const ESCAPE = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;'
};

/**
 * @param {string} s 
 * @returns {string}
 */
export const escH = s => String(s).replace(/[&<>"]/g, c => (ESCAPE)[c]);

/**
 * @param {string} s 
 * @returns {string}
 */
export const digitsOf = s => String(s).replace(/[,\s]/g, '');

/**
 * @param {number} t 
 * @returns {string}
 */
export const mmss = t => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;