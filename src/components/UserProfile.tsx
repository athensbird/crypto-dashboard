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
        setLoading(true);
        const timer = setTimeout(() => {
            fetch(`${BASE_ENDPOINT}/users/${userId}`)
                .then(res => res.json())
                .then(data => setUser(data))
                .catch(error => setError(error));

        }, 3000)

        return () => {
            setLoading(false);
            clearTimeout(timer);
        }
    }, [userId])

    useEffect(() => {
        setLoading(true);
        if (user.hasOwnProperty('watchlist')) {
            fetch(`${BASE_ENDPOINT}/coin_details/?name=${user.watchlist[0]}`)
                .then(res => res.json())
                .then(data => setCoinDetails(data[0]))
                .catch(error => setError(error))
                .finally(() => setLoading(false));
        }
    }, [user])

    console.log({error})

    if (loading && !error) return <p>Loading...</p>

    return (
        <div className="userProfile">
            {error && <p>You have an error! {error.message}</p>}
            {Object.keys(user).length > 0 && <UserDetail user={user} />}
            {Object.keys(coinDetails).length > 0 && <CoinDetail coin={coinDetails} />}
        </div>
    )
}

export default UserProfile;