import fetch from 'node-fetch';

const GITHUB_GRAPHQL_API = 'https://api.github.com/graphql';

// Get token dynamically each time instead of at import
function getToken() {
  return process.env.GITHUB_TOKEN;
}

async function queryGitHub(query, variables = {}) {
  const token = getToken();
  
  console.log('🔍 Making GitHub API request...');
  console.log('Token present:', token ? 'Yes (length: ' + token.length + ')' : 'No');
  
  if (!token) {
    throw new Error('GITHUB_TOKEN environment variable is not set!');
  }
  
  const response = await fetch(GITHUB_GRAPHQL_API, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      'User-Agent': 'GitHub-Analytics-App'
    },
    body: JSON.stringify({ query, variables })
  });

  const result = await response.json();
  
  console.log('GitHub Response Status:', response.status);
  console.log('GitHub Full Response:', JSON.stringify(result, null, 2));
  
  if (result.errors) {
    console.error('❌ GitHub GraphQL Errors:', JSON.stringify(result.errors, null, 2));
    throw new Error(`GitHub API Error: ${result.errors[0].message}`);
  }
  
  if (!result.data) {
    console.error('❌ No data in response. Full response:', result);
    throw new Error('GitHub API returned no data. Response: ' + JSON.stringify(result));
  }
  
  return result.data;
}

export async function fetchRepoDetails(owner, name) {
  console.log(`\n🔍 Fetching repo: ${owner}/${name}`);
  
  const query = `
    query($owner: String!, $name: String!) {
      repository(owner: $owner, name: $name) {
        name
        owner {
          login
        }
        description
        url
        stargazerCount
        forkCount
        watchers {
          totalCount
        }
        issues(states: OPEN) {
          totalCount
        }
        primaryLanguage {
          name
        }
        languages(first: 10, orderBy: {field: SIZE, direction: DESC}) {
          edges {
            size
            node {
              name
              color
            }
          }
        }
        createdAt
        updatedAt
      }
    }
  `;

  try {
    const data = await queryGitHub(query, { owner, name });
    
    console.log('✅ Data received from GitHub');
    
    if (!data.repository) {
      console.error('❌ Repository field is null/undefined');
      throw new Error(`Repository ${owner}/${name} not found`);
    }

    const repo = data.repository;
    
    let languages = [];
    if (repo.languages && repo.languages.edges && repo.languages.edges.length > 0) {
      const totalSize = repo.languages.edges.reduce((sum, edge) => sum + edge.size, 0);
      languages = repo.languages.edges.map(edge => ({
        name: edge.node.name,
        percentage: parseFloat(((edge.size / totalSize) * 100).toFixed(2)),
        color: edge.node.color || '#cccccc'
      }));
    }

    const result = {
      owner: repo.owner.login,
      name: repo.name,
      fullName: `${repo.owner.login}/${repo.name}`,
      description: repo.description || 'No description',
      url: repo.url,
      stars: repo.stargazerCount || 0,
      forks: repo.forkCount || 0,
      watchers: repo.watchers?.totalCount || 0,
      openIssues: repo.issues?.totalCount || 0,
      language: repo.primaryLanguage?.name || 'Unknown',
      languages,
      createdAt: repo.createdAt,
      updatedAt: repo.updatedAt
    };

    console.log('✅ Processed repo data:', result.fullName);
    return result;
    
  } catch (error) {
    console.error('❌ fetchRepoDetails error:', error.message);
    throw error;
  }
}

export async function fetchContributors(owner, name, limit = 20) {
  const token = getToken();
  console.log(`\n🔍 Fetching contributors for: ${owner}/${name}`);
  
  try {
    const response = await fetch(
      `https://api.github.com/repos/${owner}/${name}/contributors?per_page=${limit}`,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Accept': 'application/vnd.github+json',
          'User-Agent': 'GitHub-Analytics-App'
        }
      }
    );

    if (!response.ok) {
      console.error(`❌ Contributors API error: ${response.status}`);
      return [];
    }

    const contributors = await response.json();
    console.log(`✅ Fetched ${contributors.length} contributors`);
    
    return contributors.map(c => ({
      username: c.login,
      avatarUrl: c.avatar_url,
      contributions: c.contributions,
      profileUrl: c.html_url
    }));
  } catch (error) {
    console.error('❌ fetchContributors error:', error.message);
    return [];
  }
}

export async function fetchIssuesAndPRs(owner, name) {
  const query = `
    query($owner: String!, $name: String!) {
      repository(owner: $owner, name: $name) {
        openIssues: issues(states: OPEN) {
          totalCount
        }
        closedIssues: issues(states: CLOSED) {
          totalCount
        }
        openPRs: pullRequests(states: OPEN) {
          totalCount
        }
        closedPRs: pullRequests(states: CLOSED) {
          totalCount
        }
      }
    }
  `;

  try {
    const data = await queryGitHub(query, { owner, name });
    
    if (!data.repository) {
      return {
        openIssues: 0,
        closedIssues: 0,
        openPullRequests: 0,
        closedPullRequests: 0
      };
    }
    
    const repo = data.repository;
    return {
      openIssues: repo.openIssues.totalCount,
      closedIssues: repo.closedIssues.totalCount,
      openPullRequests: repo.openPRs.totalCount,
      closedPullRequests: repo.closedPRs.totalCount
    };
  } catch (error) {
    console.error('❌ fetchIssuesAndPRs error:', error.message);
    return {
      openIssues: 0,
      closedIssues: 0,
      openPullRequests: 0,
      closedPullRequests: 0
    };
  }
}

export async function fetchStargazersHistory(owner, name, limit = 100) {
  const query = `
    query($owner: String!, $name: String!, $limit: Int!, $cursor: String) {
      repository(owner: $owner, name: $name) {
        stargazers(first: $limit, after: $cursor, orderBy: {field: STARRED_AT, direction: ASC}) {
          edges {
            starredAt
            node {
              login
            }
          }
          pageInfo {
            hasNextPage
            endCursor
          }
        }
      }
    }
  `;

  try {
    const starHistory = [];
    let cursor = null;
    let hasNextPage = true;

    while (hasNextPage && starHistory.length < 500) {
      const data = await queryGitHub(query, { owner, name, limit, cursor });
      
      if (!data.repository) break;
      
      const stargazers = data.repository.stargazers;
      
      starHistory.push(...stargazers.edges.map(edge => ({
        starredAt: edge.starredAt
      })));

      hasNextPage = stargazers.pageInfo.hasNextPage;
      cursor = stargazers.pageInfo.endCursor;
    }

    return starHistory;
  } catch (error) {
    console.error('❌ fetchStargazersHistory error:', error.message);
    return [];
  }
}
