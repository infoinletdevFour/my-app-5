import React from 'react';
import { Platform } from '@/lib/platform';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  className?: string;
}


// Mobile button component
const MobileButton: React.FC<ButtonProps> = ({ children, onClick, disabled }) => {
  const RN = require('react-native');
  return (
    <RN.TouchableOpacity onPress={onClick} disabled={disabled}>
      <RN.Text>{children}</RN.Text>
    </RN.TouchableOpacity>
  );
};

// Web/Desktop button component
const WebButton: React.FC<ButtonProps> = ({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  disabled,
  className
}) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`btn btn-${variant} btn-${size} ${className || ''}`}
    >
      {children}
    </button>
  );
};

export const Button: React.FC<ButtonProps> = (props) => {
  
  if (Platform.isMobile()) {
    return <MobileButton {...props} />;
  }

  return <WebButton {...props} />;
};