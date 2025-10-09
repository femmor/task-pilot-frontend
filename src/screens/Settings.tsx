const Settings = () => {
    return (
        <section className="settings-page">
            <div className="page-header">
                <h2>Settings</h2>
                <p>Manage your profile and preferences</p>
            </div>

            <div className="settings-section">
                <h3>Profile</h3>
                <div className="profile-settings">
                    <img src="/avatar.png" alt="User avatar" className="avatar" />
                    <div>
                        <label>Name</label>
                        <input type="text" value="Femmy" />
                        <label>Email</label>
                        <input type="email" value="femmy@example.com" />
                    </div>
                </div>
            </div>

            <div className="settings-section">
                <h3>Preferences</h3>
                <label className="switch">
                    <input type="checkbox" />
                    <span>Enable dark mode</span>
                </label>
                <label className="switch">
                    <input type="checkbox" checked />
                    <span>Email notifications</span>
                </label>
            </div>
        </section>

    )
}
export default Settings