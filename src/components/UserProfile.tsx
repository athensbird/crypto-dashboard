import { useEffect, useState } from "react";
import { BASE_ENDPOINT } from "../config";
import CoinDetail from "./CoinDetail";
import UserDetail from "./UserDetail";

const UserProfile = ({ userId }) => {
    const [user, setUser] = useState({});
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    const [coinDetails, setCoinDetails] = useState({});

    useEffect(() => {
        const controller = new AbortController();

        const fetchUserAndCoinData = async () => {
            try {
                setLoading(true);
                const res = await fetch(`${BASE_ENDPOINT}/users/${userId}`, { signal: controller.signal });
                if (!res.ok) setError("No data!")
                const userData = await res.json();
                setUser(userData);

                const initCoin = userData?.watchlist?.[0];

                if (initCoin) {
                    const res = await fetch(`${BASE_ENDPOINT}/coin_details/?name=${initCoin}`, { signal: controller.signal });
                    if (!res.ok) setError("No data!")
                    const coinData = await res.json();
                    setCoinDetails(coinData[0]);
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

    if (loading) return <p>Loading...</p>
    if (error) return <p>You have an error! {error.message}</p>;

    return (
        <div className="userProfile">
            {Object.keys(user).length > 0 && <UserDetail user={user} />}
            {Object.keys(coinDetails).length > 0 && <CoinDetail coin={coinDetails} />}
        </div>
    )
}

export default UserProfile;