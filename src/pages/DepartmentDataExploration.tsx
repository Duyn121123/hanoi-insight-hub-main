import { DepartmentDataExploration as DepartmentDataExplorationComponent } from '@/components/monitoring/DepartmentDataExploration';
import hanoiBackground from '@/assets/hanoi-background.jpg';

const DepartmentDataExploration = () => {
  return (
    <div className="flex-1 space-y-6 p-6 relative min-h-screen">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-10"
        style={{ backgroundImage: `url(${hanoiBackground})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-background/80 via-background/90 to-background/95" />
      
      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            
          </div>
        </div>

        {/* Main Content */}
        <DepartmentDataExplorationComponent />
      </div>
    </div>
  );
};

export default DepartmentDataExploration;