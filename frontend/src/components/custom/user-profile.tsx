
import { Button } from '@/components/ui/button';
import { Mail, Phone, MapPin, Calendar } from 'lucide-react';
import { cn } from '@/lib/utils';

interface UserProfileProps {
  user?: any;
  className?: string;
  onUpdateProfile?: (profileData: any) => void;
}

export default function UserProfile({ user, className, onUpdateProfile }: UserProfileProps) {
  const userData = user || {};

  const name = user?.name || '';
  const title = user?.title || '';
  const email = user?.email || '';
  const phone = user?.phone || '';
  const location = user?.location || '';
  const joinDate = user?.joinDate || '';
  const avatar = user?.avatar || '';
  const stats = user?.statsSimple || ([] as any[]);
  const about = user?.about || '';
  const editProfileButton = user?.editProfileButton || '';
  const shareButton = user?.shareButton || '';
  const aboutTitle = user?.aboutTitle || '';
  const projectsLabel = user?.projectsLabel || '';
  const followersLabel = user?.followersLabel || '';
  const followingLabel = user?.followingLabel || '';
  const joinedLabel = user?.joinedLabel || '';

  // Event handlers
  const handleAvatarClick = () => {
    console.log('Avatar clicked');
    alert('View full profile picture');
  };

  const handleContactClick = (type: string, value: string) => {
    console.log(`Contact clicked: ${type} - ${value}`);
    alert(`${type}: ${value}`);
  };

  const handleEditProfile = () => {
    console.log('Edit profile clicked');
    if (onUpdateProfile) {
      onUpdateProfile({ name, title, email, phone, location, avatar, about });
    } else {
      alert('Opening profile editor...');
    }
  };

  const handleShare = () => {
    console.log('Share clicked');
    alert('Share profile: Copy link or share on social media');
  };

  const handleStatClick = (label: string, value: string | number) => {
    console.log(`Stat clicked: ${label} - ${value}`);
    alert(`${label}: ${value}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className={cn("max-w-4xl mx-auto p-4 lg:p-8", className)}>
        {/* Simple Profile Card */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            {/* Profile Picture */}
            <img
              src={avatar}
              alt="Profile"
              className="w-24 h-24 rounded-full object-cover cursor-pointer hover:opacity-80 transition-opacity"
              onClick={handleAvatarClick}
            />

            {/* Profile Info */}
            <div className="flex-1 text-center sm:text-left">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{name}</h1>
              <p className="text-gray-600 dark:text-gray-400 mb-4">{title}</p>

              {/* Contact Info */}
              <div className="space-y-2 text-sm">
                <div 
                  className="flex items-center justify-center sm:justify-start gap-2 text-gray-600 dark:text-gray-400 cursor-pointer hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  onClick={() => handleContactClick('Email', email)}
                >
                  <Mail className="w-4 h-4" />
                  <span>{email}</span>
                </div>
                <div 
                  className="flex items-center justify-center sm:justify-start gap-2 text-gray-600 dark:text-gray-400 cursor-pointer hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  onClick={() => handleContactClick('Phone', phone)}
                >
                  <Phone className="w-4 h-4" />
                  <span>{phone}</span>
                </div>
                <div 
                  className="flex items-center justify-center sm:justify-start gap-2 text-gray-600 dark:text-gray-400 cursor-pointer hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  onClick={() => handleContactClick('Location', location)}
                >
                  <MapPin className="w-4 h-4" />
                  <span>{location}</span>
                </div>
                <div className="flex items-center justify-center sm:justify-start gap-2 text-gray-600 dark:text-gray-400">
                  <Calendar className="w-4 h-4" />
                  <span>{joinedLabel} {joinDate}</span>
                </div>
              </div>

              <div className="mt-4 flex gap-3 justify-center sm:justify-start">
                <Button 
                  className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
                  onClick={handleEditProfile}
                >
                  {editProfileButton}
                </Button>
                <Button 
                  variant="outline" 
                  className="dark:border-gray-600 dark:text-gray-300"
                  onClick={handleShare}
                >
                  {shareButton}
                </Button>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700 grid grid-cols-3 gap-4 text-center">
            <div 
              className="cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700/50 rounded-lg p-2 transition-colors"
              onClick={() => handleStatClick(projectsLabel, stats.projects)}
            >
              <div className="text-2xl font-bold text-gray-900 dark:text-white">{stats.projects}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">{projectsLabel}</div>
            </div>
            <div 
              className="cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700/50 rounded-lg p-2 transition-colors"
              onClick={() => handleStatClick(followersLabel, stats.followers)}
            >
              <div className="text-2xl font-bold text-gray-900 dark:text-white">{stats.followers}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">{followersLabel}</div>
            </div>
            <div 
              className="cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700/50 rounded-lg p-2 transition-colors"
              onClick={() => handleStatClick(followingLabel, stats.following)}
            >
              <div className="text-2xl font-bold text-gray-900 dark:text-white">{stats.following}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">{followingLabel}</div>
            </div>
          </div>
        </div>

        {/* About Section */}
        <div className="mt-6 bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">{aboutTitle}</h2>
          <p className="text-gray-600 dark:text-gray-400">
            {about}
          </p>
        </div>
      </div>
    </div>
  );
}
    