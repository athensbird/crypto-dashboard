import { useState, useEffect } from "react"

export const useFetch = (url) => {
    const [data, setData] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const abortController = new AbortController();

        const fetchData = async () => {
            setLoading(true);
            try {
                const res = await fetch(url, {signal: abortController.signal});
                if (!res.ok) {throw Error("no response")};
                const payload = await res.json();
                setData(payload);
            } catch (error) {
                if (error.name === "AbortError") {
                    return;
                }
                setError(error);
            } finally {
                setLoading(false);
              }
            }

        fetchData();

        return () => abortController.abort();
    }, [url]);

    return [data, error, loading];
}