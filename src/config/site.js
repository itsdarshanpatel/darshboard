const configuredWordPressUrl = process.env.REACT_APP_WORDPRESS_URL || 'https://itsdarshanpatel.com';

export const WORDPRESS_URL = configuredWordPressUrl.replace(/\/+$/, '');

export const wordpressUrl = (path = '') => (
  `${WORDPRESS_URL}${path.startsWith('/') ? path : `/${path}`}`
);
