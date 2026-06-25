import { useFetch } from "../hooks/useFetch";
import { BASE_ENDPOINT } from "../config";

const MarketNews = () => {
    const [newsList, error, loading] = useFetch(`${BASE_ENDPOINT}/market_news`);
    if (loading) return <p>Loading...</p>
    if (error) return <p>There's an error: {error.message || "unknown error"}</p>
    if (!newsList || newsList.length === 0) return <p>No news available</p>
    return (
        <ul className="news">
            {newsList.map(({id, title, source, timestamp, impact, summary}) => (
                <li key={id} className="newsContainer">
                    <h3>{title}</h3>
                    <div className="metadata">
                        <div>
                            <p>{impact}</p>
                        </div>
                        <div className="source">
                            <p>from {source}</p>
                            <p>{timestamp}</p>
                        </div>
                    </div>
                    <div className="newsContent">
                        <p>{summary}</p>
                    </div>
                </li>
            ))}
        </ul>
    )
};

export default MarketNews;