import { useEffect, useState } from "react";
import { BASE_ENDPOINT } from "../config";
import CoinDetail from "./CoinDetail";
import UserDetail from "./UserDetail";
import FullWatchlistGrid from "./FullWatchlistGrid";

const UserProfile = ({ userId }) => {
    const [user, setUser] = useState({});
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    const [coinDetails, setCoinDetails] = useState({});
    const [coinList, setCoinList] = useState([]);

    useEffect(() => {
        const controller = new AbortController();

        const getCoinDetails = async (coinName) => {
            const res = await fetch(`${BASE_ENDPOINT}/coin_details/?name=${coinName}`, { signal: controller.signal });
            if (!res.ok) throw Error(`no info for ${coinName}`);
            const data = await res.json();
            return data[0];
        }

        const fetchUserAndCoinData = async () => {
            try {
                setLoading(true);
                const res = await fetch(`${BASE_ENDPOINT}/users/${userId}`, { signal: controller.signal });
                if (!res.ok) setError("No data!")
                const userData = await res.json();
                setUser(userData);

                const watchlist = userData?.watchlist;

                if (watchlist && watchlist.length > 0) {
                    const getCoinPromises = watchlist.map(coinName => getCoinDetails(coinName));
                    const coinListRes = await Promise.all(getCoinPromises);
                    if (coinListRes.length > 0) setCoinList(coinListRes);
                }
            } catch (error) {
                if (error.name === "AbortError") {
                    return;
                }
                setError(error);
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        fetchUserAndCoinData();

        return () => { controller.abort() }
    }, [userId])

    console.log({ coinList })

    if (loading) return <p>Loading...</p>
    if (error) return <p>You have an error! {error.message}</p>;

    return (
        <div className="userProfile">
            {Object.keys(user).length > 0 && <UserDetail user={user} />}
            {Object.keys(coinDetails).length > 0 && <CoinDetail coin={coinDetails} />}
            {coinList.length > 0 && <FullWatchlistGrid watchlist={coinList} />}
        </div>
    )
}

export default UserProfile;