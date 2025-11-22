export const typeDefs = `#graphql
  type Language {
    name: String!
    percentage: Float!
    color: String!
  }

  type Repo {
    id: ID!
    owner: String!
    name: String!
    fullName: String!
    description: String
    url: String!
    stars: Int!
    forks: Int!
    watchers: Int!
    openIssues: Int!
    language: String
    languages: [Language!]!
    createdAt: String!
    updatedAt: String!
    lastFetched: String!
  }

  type Snapshot {
    id: ID!
    repoId: ID!
    fullName: String!
    stars: Int!
    forks: Int!
    openIssues: Int!
    closedIssues: Int!
    openPullRequests: Int!
    closedPullRequests: Int!
    contributors: Int!
    timestamp: String!
  }

  type Contributor {
    id: ID!
    username: String!
    avatarUrl: String!
    contributions: Int!
    profileUrl: String!
  }

  type Query {
    searchRepo(owner: String!, name: String!): Repo
    getRepo(id: ID!): Repo
    getRepoSnapshots(fullName: String!, days: Int): [Snapshot!]!
    getContributors(fullName: String!, limit: Int): [Contributor!]!
    compareRepos(repos: [String!]!): [Repo!]!
  }

  type Mutation {
    refreshRepo(owner: String!, name: String!): Repo
  }
`;
