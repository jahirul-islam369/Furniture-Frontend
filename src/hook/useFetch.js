import { useEffect, useState } from "react";
import axiosPublic from "../Config/axiosPublic";

const useFetch = (endpoint) => {
  const [data, setData] = useState([]); // always array

  console.log(data);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refetchState, setRefetchState] = useState(false); // boolean

  const refetch = () => {
    setRefetchState((prev) => !prev);
  };

  useEffect(() => {
    if (!endpoint) {
      // VERY IMPORTANT
      setLoading(false);
      return;
    }

    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await axiosPublic.get(`/${endpoint}`, {
          withCredentials: true, // JWT cookie
        });

        setData(response.data);
      } catch (err) {
        console.log(err);
        setData([]); // error হলেও array
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [endpoint, refetchState]);

  return { data, loading, error, refetch };
};

export default useFetch;
