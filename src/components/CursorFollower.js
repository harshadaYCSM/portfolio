import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useMousePosition } from '../hooks/useScrollAnimation';
import { useTheme as useCustomTheme } from "../context/ThemeContext";

const CursorFollower = () => {
  const mousePosition = useMousePosition();
  const { isDarkMode } = useCustomTheme();
  const [isHovering, setIsHovering] = useState(false);
  const [cursorText, setCursorText] = useState('');

  useEffect(() => {
    const handleMouseOver = (e) => {
      try {
        const target = e.target;
        
        // Check if target is a valid DOM element
        if (target && target.nodeType === Node.ELEMENT_NODE) {
          const isClickable = target.tagName === 'BUTTON' || 
                             target.tagName === 'A' || 
                             (target.closest && target.closest('button')) || 
                             (target.closest && target.closest('a')) ||
                             target.style.cursor === 'pointer' ||
                             target.getAttribute('role') === 'button';
          
          if (isClickable) {
            setIsHovering(true);
            setCursorText(target.getAttribute('data-cursor-text') || 'Click');
          }
        }
      } catch (error) {
        // Silently handle any errors to prevent breaking the app
        console.warn('CursorFollower error:', error);
      }
    };

    const handleMouseOut = (e) => {
      try {
        const target = e.target;
        
        if (target && target.nodeType === Node.ELEMENT_NODE) {
          const isClickable = target.tagName === 'BUTTON' || 
                             target.tagName === 'A' || 
                             (target.closest && target.closest('button')) || 
                             (target.closest && target.closest('a')) ||
                             target.style.cursor === 'pointer' ||
                             target.getAttribute('role') === 'button';
          
          if (isClickable) {
            setIsHovering(false);
            setCursorText('');
          }
        }
      } catch (error) {
        // Silently handle any errors
        console.warn('CursorFollower error:', error);
      }
    };

    document.addEventListener('mouseover', handleMouseOver, true);
    document.addEventListener('mouseout', handleMouseOut, true);

    return () => {
      document.removeEventListener('mouseover', handleMouseOver, true);
      document.removeEventListener('mouseout', handleMouseOut, true);
    };
  }, []);

  // Only show on desktop and if window is available
  if (typeof window === 'undefined' || window.innerWidth < 768) return null;

  return (
    <>
      {/* Main cursor dot */}
      <motion.div
        style={{
          position: 'fixed',
          left: mousePosition.x - 8,
          top: mousePosition.y - 8,
          width: 16,
          height: 16,
          background: isDarkMode 
            ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
            : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 9999,
          mixBlendMode: 'difference',
        }}
        animate={{
          scale: isHovering ? 0 : 1,
        }}
        transition={{ type: 'spring', stiffness: 500, damping: 28 }}
      />

      {/* Cursor ring */}
      <motion.div
        style={{
          position: 'fixed',
          left: mousePosition.x - 20,
          top: mousePosition.y - 20,
          width: 40,
          height: 40,
          border: `2px solid ${isDarkMode ? '#667eea' : '#764ba2'}`,
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 9998,
        }}
        animate={{
          scale: isHovering ? 2 : 1,
          opacity: isHovering ? 0.8 : 0.3,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      />

      {/* Cursor text */}
      {isHovering && cursorText && (
        <motion.div
          style={{
            position: 'fixed',
            left: mousePosition.x + 20,
            top: mousePosition.y - 10,
            background: isDarkMode ? 'rgba(0, 0, 0, 0.8)' : 'rgba(255, 255, 255, 0.9)',
            color: isDarkMode ? 'white' : 'black',
            padding: '4px 8px',
            borderRadius: '4px',
            fontSize: '12px',
            fontWeight: 600,
            pointerEvents: 'none',
            zIndex: 9997,
            whiteSpace: 'nowrap',
          }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.2 }}
        >
          {cursorText}
        </motion.div>
      )}
    </>
  );
};

export default CursorFollower;