const PointsSystem = ({ user, orders }) => {
  const paidOrders = orders.filter(o => o.status === 'paid');
  const points = paidOrders.length * 10;
  const nextLevel = {
    'Agent': { required: 1000, becomes: 'Team Leader' },
    'Team Leader': { required: 5000, becomes: 'Master' }
  }[user.role];

  return (
    <div className="bg-blue-50 p-4 rounded-lg">
      <div className="flex justify-between items-center mb-2">
        <span className="font-medium">Vos points</span>
        <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm">
          {points} pts
        </span>
      </div>
      
      {nextLevel && (
        <div className="mt-3">
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-green-500" 
              style={{ width: `${Math.min(100, (points / nextLevel.required) * 100)}%` }}
            />
          </div>
          <p className="text-xs mt-1 text-gray-600">
            {nextLevel.required - points} pts avant {nextLevel.becomes}
          </p>
        </div>
      )}
    </div>
  );
};