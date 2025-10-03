<?php

use Flarum\Extend;

return [
    (new Extend\Frontend('forum'))
        ->js(__DIR__.'/js/dist/forum.js'),
        
    (new Extend\Frontend('admin'))
        ->js(__DIR__.'/js/dist/admin.js'),
        
    (new Extend\Locales(__DIR__.'/locale')),
        
    (new Extend\Settings())
        ->serializeToForum('replyIcon.defaultIcon', 'reply-icon.default-icon', null, 'fas fa-reply'),
];