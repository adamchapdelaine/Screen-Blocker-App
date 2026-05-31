const ProgressCircle = ({progress}: {progress: number}) => {
    const radius = 50;
    const strokeWidth = 10;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (progress / 100) * circumference;

    return (
        <svg width="120" height="120">
            <circle
                stroke="lightgray"
                fill="transparent"
                r={radius}
                cx="60"
                cy="60"
                strokeWidth={strokeWidth}
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                style={{transition: 'stroke-dashoffset 0.5s ease-in-out'}}
            />
        </svg>
    );
}

export default ProgressCircle;