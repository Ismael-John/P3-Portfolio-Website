window.PortfolioPreloaderProgress = (() => {
    const listeners = new Set();

    let completed = 0;
    let successful = 0;
    let total = 0;
    let ready = false;
    let failures = [];

    function reset(taskCount) {
        completed = 0;
        successful = 0;
        total = taskCount;
        ready = false;
        failures = [];

        notify();
    }

    function getProgress() {
        if (ready) {
            return 100;
        }

        if (total === 0) {
            return 0;
        }

        return Math.min(99, Math.floor(successful / total * 100));
    }

    function getStatus() {
        return {
            progress: getProgress(),
            completed,
            successful,
            total,
            ready,
            failed: failures.length,
            failures: failures.slice()
        };
    }

    function notify() {
        const status = getStatus();

        listeners.forEach(callback => {
            try {
                callback(status.progress, status);
            } catch (error) {
                console.error(error);
            }
        });
    }

    function onProgress(callback) {
        listeners.add(callback);

        const status = getStatus();

        callback(status.progress, status);

        return () => listeners.delete(callback);
    }

    function recordSuccess() {
        successful++;
    }

    function recordFailure(label, error) {
        failures.push({
            label,
            message: error.message
        });

        console.error("[Preloader]", label, error);
    }

    function completeTask() {
        completed++;
        notify();
    }

    function hasFailures() {
        return failures.length > 0;
    }

    function isLoading() {
        return completed < total;
    }

    function isReady() {
        return ready;
    }

    function finish() {
        ready = completed === total && !hasFailures();

        notify();

        return getStatus();
    }

    return {
        reset,
        getProgress,
        getStatus,
        onProgress,
        recordSuccess,
        recordFailure,
        completeTask,
        hasFailures,
        isLoading,
        isReady,
        finish
    };
})();