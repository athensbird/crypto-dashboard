export const getCoinDetailsReq = async (endpoint, coinName) => {
    const res = await fetch(`${endpoint}/coin_details/?name=${coinName}`);
    const data = await res.json();
    return data[0];
}
