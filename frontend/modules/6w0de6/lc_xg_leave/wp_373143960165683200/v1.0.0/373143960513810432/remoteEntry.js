// remoteEntry.js for wp_373143960165683200@v1.0.0
const get = async (module) => {
    if (module === './Page') {
        const m = await import('./page.js');
        return () => m.default || m;
    }
    throw new Error('Module ' + module + ' not found');
};
const init = () => {};
export { get, init };