import MetroOverview from '../MetroOverview';

export default function MetroOverviewExample() {
  const stats = {
    totalTrains: 25,
    operational: 20,
    maintenance: 4,
    withdrawn: 1,
    clearancePending: 3,
    clearanceCleared: 19,
    clearanceExpired: 3,
    overallEfficiency: 92,
    punctualityTarget: 99.5,
    currentPunctuality: 98.2,
    totalMileage: 1250000, // 1.25M km total
    avgMileage: 50000, // 50K km average
  };

  return (
    <div className="p-4">
      <MetroOverview stats={stats} />
    </div>
  );
}