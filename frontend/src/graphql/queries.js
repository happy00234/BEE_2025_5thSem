import { gql } from '@apollo/client';

export const SEARCH_REPO = gql`
  query SearchRepo($owner: String!, $name: String!) {
    searchRepo(owner: $owner, name: $name) {
      id
      owner
      name
      fullName
      description
      url
      stars
      forks
      watchers
      openIssues
      language
      languages {
        name
        percentage
        color
      }
      createdAt
      updatedAt
    }
  }
`;

export const GET_REPO_SNAPSHOTS = gql`
  query GetRepoSnapshots($fullName: String!, $days: Int) {
    getRepoSnapshots(fullName: $fullName, days: $days) {
      id
      stars
      forks
      openIssues
      closedIssues
      openPullRequests
      closedPullRequests
      contributors
      timestamp
    }
  }
`;

export const GET_CONTRIBUTORS = gql`
  query GetContributors($fullName: String!, $limit: Int) {
    getContributors(fullName: $fullName, limit: $limit) {
      id
      username
      avatarUrl
      contributions
      profileUrl
    }
  }
`;

export const COMPARE_REPOS = gql`
  query CompareRepos($repos: [String!]!) {
    compareRepos(repos: $repos) {
      id
      fullName
      description
      stars
      forks
      openIssues
      language
    }
  }
`;

export const REFRESH_REPO = gql`
  mutation RefreshRepo($owner: String!, $name: String!) {
    refreshRepo(owner: $owner, name: $name) {
      id
      fullName
      stars
      forks
    }
  }
`;
