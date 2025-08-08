// API 설정
export const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8000/api';

// 기타 설정
export const APP_CONFIG = {
  APP_NAME: 'Instagram Caption Generator',
  VERSION: '1.0.0',
  MAX_FILE_SIZE: 10 * 1024 * 1024, // 10MB
  SUPPORTED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/webp', 'image/gif'],
  MAX_CAPTION_LENGTH: 2200 // Instagram 캡션 최대 길이
};
