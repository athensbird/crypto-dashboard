const CoinDetail = ({ coin }) => {
    const { name, curPrice: price, change_24h, marketCap } = coin;
    return (
        <div>
            <h2>Coin Details</h2>
            <div className="coinDetail">
                <p className="coinName">{name}</p>
                <div className="coinPrice">
                    <h4 className="coinCurPrice">current: ${price}</h4>
                    <h4 className="coinPriceChange">24hour change: ${change_24h}</h4>
                </div>
            </div>
        </div>
    )
}

export default CoinDetail;