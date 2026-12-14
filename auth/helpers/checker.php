<?php

/**
 * Check if the value matches the pattern
 * @param {array} patterns - The patterns to check against
 * @param {string} value - The value to check
 * @param {Function} callback - The callback to call if the value does not match the pattern
 * @returns {boolean} - True if the value matches the pattern, false otherwise
 */
function checker(array $patterns, string $value, callable $callback): bool{
    foreach ($patterns as $key => $pattern) {
        if (!preg_match($pattern, $value)) {
            $callback($key);
            return false;
        }
    }
    return true;
}
