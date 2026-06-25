const UserDetail = ({user}) => {
    const {name, email} = user;
    return (
        <div className="userDetail">
            <h3>User Details</h3>
            <p><b>Name</b>: {name}</p>
            <p><b>Email</b>: {email}</p>
        </div>
    );
}

export default UserDetail;