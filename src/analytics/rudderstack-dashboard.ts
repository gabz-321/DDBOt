import { Analytics, TEvents } from '@deriv-com/analytics';
import { ACTION, form_name } from './constants';

// Note: dashboard_click_name and announcement_* properties are not in BotForm type - using any type
export const rudderStackSendDashboardClickEvent = ({ dashboard_click_name, subpage_name }: any) => {
    Analytics.trackEvent('ce_bot_form', {
        action: ACTION.OPEN,
        form_name,
        subpage_name,
    });
};

export const rudderStackSendAnnouncementClickEvent = ({ announcement_name }: any) => {
    Analytics.trackEvent('ce_bot_form', {
        action: ACTION.OPEN,
        form_name,
        subform_name: 'quick_strategy',
        subform_source: 'dashboard',
    });
};

export const rudderStackSendAnnouncementActionEvent = ({
    announcement_name,
    announcement_action,
}: any) => {
    Analytics.trackEvent('ce_bot_form', {
        action: ACTION.CLOSE,
        form_name,
        subform_name: 'quick_strategy',
        subform_source: 'dashboard',
    });
};
