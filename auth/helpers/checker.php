<?php

function checker($patterns, $value, $callback){
    foreach ($patterns as $key => $pattern) {
        echo $key . ' ' . $pattern . ' ' . $value . PHP_EOL;
        if (!preg_match($pattern, $value)) {
            $callback($key);
        }
    }
    return true;
}
