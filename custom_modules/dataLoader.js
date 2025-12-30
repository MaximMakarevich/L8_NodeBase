module.exports = async () => {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!response.ok) throw new Error('Fetch failed');
        const data = await response.json();
        return { data, isLoading: false, error: null };
    } catch (err) {
        return { data: [], isLoading: false, error: err.message };
    }
};