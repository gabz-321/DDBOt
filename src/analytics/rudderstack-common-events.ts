import { Analytics, TEvents } from '@deriv-com/analytics';
import { ACTION, form_name, TFormStrategy } from './constants';
import { getRsStrategyType } from './utils';

export const rudderStackSendOpenEvent = ({
    subpage_name,
    subform_source,
    subform_name,
}: TEvents['ce_bot_form']) => {
    Analytics.trackEvent('ce_bot_form', {
        action: ACTION.OPEN,
        form_name,
        subpage_name,
        subform_name,
        subform_source,
    });
};

export const rudderStackSendCloseEvent = ({
    subform_name,
    quick_strategy_tab,
    selected_strategy,
}: TEvents['ce_bot_form'] & TFormStrategy) => {
    Analytics.trackEvent('ce_bot_form', {
        action: ACTION.CLOSE,
        form_name,
        subform_name,
        quick_strategy_tab,
        strategy_name: getRsStrategyType(selected_strategy),
    });
};

export const rudderStackSendRunBotEvent = ({ subpage_name }: TEvents['ce_bot_form']) => {
    Analytics.trackEvent('ce_bot_form', {
        action: ACTION.RUN_BOT,
        form_name,
        subpage_name,
    });
};

// Note: upload_provider, upload_id, upload_type are not in BotForm type - using with any type to allow calls
export const rudderStackSendUploadStrategyStartEvent = ({ upload_provider, upload_id }: any) => {
    // Using OPEN action as proxy since UPLOAD_STRATEGY_START doesn't exist in current version
    Analytics.trackEvent('ce_bot_form', {
        action: ACTION.OPEN,
        form_name,
        subform_name: 'load_strategy',
        subpage_name: 'bot_builder',
    });
};

export const rudderStackSendUploadStrategyCompletedEvent = ({
    upload_provider,
    upload_id,
    upload_type,
}: any) => {
    Analytics.trackEvent('ce_bot_form', {
        action: ACTION.CLOSE,
        form_name,
        subform_name: 'load_strategy',
        subpage_name: 'bot_builder',
    });
};

export const rudderStackSendUploadStrategyFailedEvent = ({
    upload_provider,
    upload_id,
    upload_type,
    error_message,
    error_code,
}: any) => {
    Analytics.trackEvent('ce_bot_form', {
        action: ACTION.CLOSE,
        form_name,
        subform_name: 'load_strategy',
        subpage_name: 'bot_builder',
    });
};

export const rudderStackSendGoogleDriveConnectEvent = () => {
    Analytics.trackEvent('ce_bot_form', {
        action: ACTION.OPEN,
        form_name,
        subpage_name: 'bot_builder',
    });
};

export const rudderStackSendGoogleDriveDisconnectEvent = () => {
    Analytics.trackEvent('ce_bot_form', {
        action: ACTION.CLOSE,
        form_name,
        subpage_name: 'bot_builder',
    });
};

export const rudderStackSendPWAInstallEvent = () => {
    Analytics.trackEvent('ce_bot_form', {
        action: ACTION.OPEN,
        form_name,
        subform_name: 'quick_strategy',
        subform_source: 'dashboard',
    });
};
