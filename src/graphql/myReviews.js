import { gql } from '@apollo/client';

export const GET_MY_REVIEWS = gql`
  query GetMyReviews {
    me {
      id
      username
      reviews {
        edges {
          node {
            id
            rating
            text
            createdAt
            repositoryId
            repository {
              id
              fullName
            }
          }
        }
      }
    }
  }
`;

export const DELETE_REVIEW = gql`
  mutation DeleteReview($id: ID!) {
    deleteReview(id: $id)
  }
`;
