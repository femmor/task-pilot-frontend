const Welcome = () => {
    const hours = new Date().getHours();
    const timeOfDay = hours < 12 ? "morning" : hours < 18 ? "afternoon" : "evening";

    return (
        <div className="welcome">
            <h1 className="mb-0">Good {timeOfDay}, Femmy 👋🏻</h1>
        </div>
    )
}
export default Welcome