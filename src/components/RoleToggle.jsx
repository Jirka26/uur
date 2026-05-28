const RoleToggle = ({ isAdmin, setIsAdmin, setIsCreating }) => {
    return (
        <div className="role-switch-container">
            Pohled:
            <button
                className={`role-btn ${!isAdmin ? 'active-admin' : ''}`}
                onClick={() => { setIsAdmin(false); setIsCreating(false); }}
            >
                Divák
            </button>
            <button
                className={`role-btn ${isAdmin ? 'active-admin' : ''}`}
                onClick={() => setIsAdmin(true)}
            >
                Správce
            </button>
        </div>
    );
};

export default RoleToggle;