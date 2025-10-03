import app from 'flarum/forum/app';
import { extend } from 'flarum/common/extend';
import Button from 'flarum/common/components/Button';
import CommentPost from 'flarum/forum/components/CommentPost';

app.initializers.add('reply-icon', () => {
  // Extend the mentions extension's reply button to add icon
  extend(CommentPost.prototype, 'actionItems', function (items) {
    // Get the custom icon setting
    const defaultIcon = app.forum && app.forum.attribute ? app.forum.attribute('replyIcon.defaultIcon') : null;
    
    if (defaultIcon && defaultIcon.trim() && items.has('reply')) {
      const originalReplyButton = items.get('reply');
      
      // Only modify if it's the mentions extension's reply button and doesn't already have an icon
      if (originalReplyButton && 
          originalReplyButton.children && 
          originalReplyButton.children.length > 0 &&
          !originalReplyButton.attrs.icon) {
        
        // Clone the button with icon added
        const post = this.attrs.post;
        items.replace('reply', 
          <Button 
            className="Button Button--link" 
            icon={defaultIcon}
            onclick={originalReplyButton.attrs.onclick}
          >
            {app.translator.trans('flarum-mentions.forum.post.reply_link')}
          </Button>
        );
        

      }
    }
  }, 100); // Lower priority to run after mentions extension
});