import { useEffect, useState } from "react";
import { BASE_ENDPOINT } from "../config";
import CoinDetail from "./CoinDetail";
import UserDetail from "./UserDetail";

const UserProfile = ({ userId }) => {
    const [user, setUser] = useState({});
    const [error, setError] = useState(null);
    const [coinDetails, setCoinDetails] = useState({});

    useEffect(() => {
        fetch(`${BASE_ENDPOINT}/users/${userId}`)
            .then(res => res.json())
            .then(data => setUser(data))
            .catch(error => setError(error));
    }, [])

    useEffect(() => {
        if (user.hasOwnProperty('watchlist')) {
            fetch(`${BASE_ENDPOINT}/coin_details/?name=${user.watchlist[0]}`)
                .then(res => res.json())
                .then(data => setCoinDetails(data[0]))
                .catch(error => setError(error));
        }
    }, [user])

    const { id = 0, name = '', email = '' } = user;
    console.log({coinDetails})

    return (
        <div className="userProfile">
            {error && <p>You have an error! {error}</p>}
            {user && <UserDetail user={user} />}
            {coinDetails && <CoinDetail coin={coinDetails} />}
        </div>
    )
}

export default UserProfile;