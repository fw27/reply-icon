import app from 'flarum/admin/app';

app.initializers.add('reply-icon', () => {
  app.extensionData
    .for('flarum/reply-icon')
    .registerSetting({
      setting: 'reply-icon.default-icon',
      type: 'string',
      label: app.translator.trans('reply-icon.admin.settings.default_icon_label') || 'Default Reply Button Icon',
      help: app.translator.trans('reply-icon.admin.settings.default_icon_help') || 'FontAwesome 6 icon class for reply buttons (e.g., fas fa-reply, far fa-comment)',
      placeholder: 'fas fa-reply',
    });
});