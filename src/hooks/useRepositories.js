import { useQuery } from '@apollo/client/react';
import { GET_REPOSITORIES } from '../graphql/queries';

const useRepositories = (variables = {}) => {
  const { data, loading, error, refetch } = useQuery(
    GET_REPOSITORIES,
    {
      variables: {
        orderBy: 'CREATED_AT',
        orderDirection: 'DESC',
        searchKeyword: '',
        ...variables,
      },
      fetchPolicy: 'cache-and-network',
    }
  );

  return {
    repositories: data?.repositories,
    loading,
    error,
    refetch,
  };
};

export default useRepositories;
