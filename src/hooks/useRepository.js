import { useRef } from 'react';
import { useQuery } from '@apollo/client/react';
import { GET_REPOSITORY } from '../graphql/repository';

const useRepository = (id) => {
  const fetching = useRef(false);

  const { data, loading, error, fetchMore, refetch } = useQuery(
    GET_REPOSITORY,
    {
      variables: { id, first: 3 },
      fetchPolicy: 'cache-and-network',
      notifyOnNetworkStatusChange: true,
    }
  );

  const handleFetchMore = async () => {
    const pageInfo = data?.repository?.reviews?.pageInfo;

    if (!pageInfo?.hasNextPage || loading || fetching.current) {
      return;
    }

    fetching.current = true;

    try {
      await fetchMore({
        variables: {
          id,
          first: 3,
          after: pageInfo.endCursor,
        },
        updateQuery: (previous, { fetchMoreResult }) => {
          if (!fetchMoreResult?.repository) return previous;

          const oldReviews = previous.repository.reviews;
          const newReviews = fetchMoreResult.repository.reviews;

          const edges = [
            ...oldReviews.edges,
            ...newReviews.edges,
          ];

          const uniqueEdges = [
            ...new Map(
              edges.map(edge => [edge.node.id, edge])
            ).values(),
          ];

          return {
            ...previous,
            repository: {
              ...previous.repository,
              reviews: {
                ...newReviews,
                edges: uniqueEdges,
              },
            },
          };
        },
      });
    } catch (err) {
      console.warn('Could not load more reviews', err.message);
    } finally {
      fetching.current = false;
    }
  };

  return {
    repository: data?.repository,
    loading,
    error,
    refetch,
    fetchMore: handleFetchMore,
  };
};

export default useRepository;
