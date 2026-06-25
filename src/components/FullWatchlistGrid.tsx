const FullWatchlistGrid = ({watchlist}) => {
    if (!watchlist || watchlist.length == 0) return <p>No items in watchlist</p>

    return (
        <div className="fullWatchlist">
            <div className="title">
                <h2>Coin Watchlist</h2>
            </div>
            <div className="watchlistGrid">
                <table>
                    <thead>
                        <tr>
                            <th>id</th>
                            <th>name</th>
                            <th>price</th>
                            <th>24h change</th>
                            <th>marketCap</th>
                        </tr>
                    </thead>
                    <tbody>
                        {watchlist.filter(coin => coin).map(({id, name, curPrice: price, change_24h, marketCap}) => (
                            <tr key={id}>
                                <td>{id}</td>
                                <td style={{textTransform: "capitalize"}}>{name}</td>
                                <td>${price}</td>
                                <td style={{color: change_24h > 0 ? 'green': 'red'}}>${change_24h}</td>
                                <td>${marketCap}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default FullWatchlistGrid;