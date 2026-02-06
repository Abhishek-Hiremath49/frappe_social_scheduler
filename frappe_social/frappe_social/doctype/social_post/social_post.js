<<<<<<< HEAD
function isAdMode(frm) {
    return frm.doc.is_ad === 1;
}

function toggleAdFields(frm) {
    // Campaign field is available for both ads and normal posts
    const adOnlyFields = [
        'select_ad_account',
        'select_ad_set',
        'selected_facebook_page'
    ];

    adOnlyFields.forEach(f => {
        frm.toggle_display(f, isAdMode(frm));
        frm.toggle_reqd(f, isAdMode(frm));
    });
    
    // Toggle normal post fields (hide when in ad mode)
    const postFields = ['account'];
    postFields.forEach(f => {
        frm.toggle_display(f, !isAdMode(frm));
        frm.toggle_reqd(f, !isAdMode(frm));
    });

    // Campaign is always visible but only required for ads
    frm.toggle_reqd('campagin', isAdMode(frm));
}

function validateAdBeforePublish(frm) {
    if (!isAdMode(frm)) return true;

    const required = {
        campagin: 'Campaign',
        select_ad_account: 'Ad Account',
        select_ad_set: 'Ad Set',
        selected_facebook_page: 'Facebook Page'
    };

    for (let field in required) {
        if (!frm.doc[field]) {
            frappe.msgprint({
                title: __('Missing Field'),
                indicator: 'red',
                message: __(`${required[field]} is required to publish an Ad`)
            });
            return false;
        }
    }
    return true;
}

frappe.ui.form.on('Social Post', {

    onload(frm) {
        toggleAdFields(frm);
        setup_ad_filters(frm);
        setup_campaign_filter(frm);
    },

    refresh: function (frm) {

        toggleAdFields(frm);

=======
// Copyright (c) 2024, Frappe Social and contributors
// For license information, please see license.txt
frappe.ui.form.on('Social Post', {
    refresh: function (frm) {
>>>>>>> abhi/main
        if (frm.is_new()) {
            $('.page-actions button.text-muted.btn.btn-default.icon-btn').hide();
            $('.page-actions button.btn.btn-default.icon-btn').hide();
            $('.page-actions button.btn.btn-default.ellipsis').hide();
        } else {
            $('.page-actions button.btn.btn-default.ellipsis').show();
            $('.btn-secondary[data-label="Cancel"]').remove();
<<<<<<< HEAD
            if (document.querySelector('.menu-btn-group')) {
                document.querySelector('.menu-btn-group').style.display = 'none';
            }
=======
            document.querySelector('.menu-btn-group').style.display = 'none';
>>>>>>> abhi/main
            $('.page-actions button.text-muted.btn.btn-default.icon-btn').hide();
            $('.page-actions button.text-muted.btn.btn-default.prev-doc').show();
            $('.page-actions button.text-muted.btn.btn-default.next-doc').show();
        }

        frm.dashboard.clear_headline();
        apply_filters(frm);
        update_account_details(frm);
        update_character_count(frm);
        start_live_character_count(frm);
        frm.trigger('update_status_indicator');

<<<<<<< HEAD
        // Display IDs if created
=======
>>>>>>> abhi/main
        frm.dashboard.set_headline(`
            <div style="color: #e4a63cff; font-weight: 600; font-size: 15px; text-align: center;">
                ⚠️ Please note that you need to Save the Post first for you to be able to Publish or Schedule
            </div>
        `);

        if (frm.doc.status === 'Published') {
            frm.dashboard.clear_headline();
        }

        frm.get_field('character_limit').$wrapper.css({ 'margin': '0', 'padding': '0', 'width': '100%' });

        if (frm.doc.status === 'Draft') {
            if (!frm.is_dirty()) {
                frm.add_custom_button(__('Publish Now'), () => frm.trigger('publish_now'), __('Actions'));
                frm.add_custom_button(__('Schedule Post'), () => frm.trigger('schedule_post'), __('Actions'));
            }
        }

        if (frm.doc.status === 'Scheduled') {
            frm.add_custom_button(__('Publish Now'), function () { frm.trigger('publish_now'); }, __('Actions'));
            frm.add_custom_button(__('Reschedule Post'), function () { frm.trigger('reschedule_post'); }, __('Actions'));
            frm.add_custom_button(__('Cancel'), function () { frm.trigger('cancel_post'); }, __('Actions'));
        }

        if (frm.doc.status === 'Failed') {
            frm.add_custom_button(__('Retry'), function () { frm.trigger('retry_post'); }, __('Actions'))
            frm.add_custom_button(__('Reschedule Post'), function () { frm.trigger('reschedule_post'); }, __('Actions'));
        }

        if (frm.doc.status === 'Cancelled') {
            frm.add_custom_button(__('Publish Now'), function () { frm.trigger('publish_now'); }, __('Actions'));
            frm.add_custom_button(__('Reschedule Post'), function () { frm.trigger('reschedule_post'); }, __('Actions'));
        }

        if (frm.doc.status === 'Published') {
            frm.add_custom_button(__('Fetch Analytics'), function () { frm.trigger('fetch_post_analytics'); }, __('Actions'));
            frm.add_custom_button(__('View Analytics'), function () {
                frappe.set_route('List', 'Social Post Analytics', { social_post: frm.doc.name });
            }, __('Actions'));
        }

        if (frm.doc.link && !frm.doc.url_build) {
            auto_build_utm(frm);
        }

        let checked = 0;
        if (frm.doc.is_post) checked++;
        if (frm.doc.is_story) checked++;
        if (frm.doc.is_reel) checked++;
<<<<<<< HEAD
        if (frm.doc.is_ad) checked++;
        if (checked > 1) {
            frappe.msgprint('Only one option allowed. Resetting others.');
            frm.set_value('is_story', 0);
            frm.set_value('is_reel', 0);
            frm.set_value('is_ad', 0);
        }
    },

=======
        if (checked > 1) {
            // Optionally auto-resolve (e.g., prioritize one) or alert
            frappe.msgprint('Only one option allowed. Resetting others.');
            frm.set_value('is_story', 0);
            frm.set_value('is_reel', 0);
        }
    },


>>>>>>> abhi/main
    is_post(frm) {
        if (frm.doc.is_post) {
            frm.set_value('is_story', 0);
            frm.set_value('is_reel', 0);
<<<<<<< HEAD
            frm.set_value('is_ad', 0);
        }
        toggleAdFields(frm);
    },
    
=======
        }
    },
>>>>>>> abhi/main
    is_story(frm) {
        if (frm.doc.is_story) {
            frm.set_value('is_post', 0);
            frm.set_value('is_reel', 0);
<<<<<<< HEAD
            frm.set_value('is_ad', 0);
        }
        toggleAdFields(frm);
    },
    
=======
        }
    },
>>>>>>> abhi/main
    is_reel(frm) {
        if (frm.doc.is_reel) {
            frm.set_value('is_post', 0);
            frm.set_value('is_story', 0);
<<<<<<< HEAD
            frm.set_value('is_ad', 0);
        }
        toggleAdFields(frm);
    },

    is_ad(frm) {
        if (frm.doc.is_ad) {
            frm.set_value('is_post', 0);
            frm.set_value('is_story', 0);
            frm.set_value('is_reel', 0);
        }
        toggleAdFields(frm);
        apply_filters(frm);
        setup_ad_filters(frm);
=======
        }
>>>>>>> abhi/main
    },

    update_status_indicator: function (frm) {
        let indicator = 'grey';
        let status = frm.doc.status;

        if (status === 'Draft') indicator = 'grey';
        else if (status === 'Scheduled') indicator = 'blue';
        else if (status === 'Publishing') indicator = 'royalblue';
        else if (status === 'Published') indicator = 'green';
        else if (status === 'Failed') indicator = 'orange';
        else if (status === 'Cancelled') indicator = 'red';

        frm.page.set_indicator(status, indicator);
    },

    after_save: function (frm) {
        if (frm.doc.status === 'Draft') {
            frappe.msgprint({
                title: __('Post Saved'),
                message: __("Post schedule has been saved. Please note that the Post will be scheduled only when you <strong>Schedule</strong> it or <strong>Publish</strong> it now."),
                indicator: 'blue',
                wide: true
            }, 4);
        }
    },

    scheduled_time: function (frm) {
        if (!frm.doc.scheduled_time) return;

        const selected = moment(frm.doc.scheduled_time);
<<<<<<< HEAD
        const now = frappe.datetime.now_datetime();
=======
        const now = moment();
>>>>>>> abhi/main

        if (selected.isBefore(now)) {
            frappe.msgprint({
                title: __("Invalid Time"),
                message: __("You cannot schedule a post for a past time."),
                indicator: "red"
            });
            frm.set_value("scheduled_time", null);
        }
    },

    publish_now: function (frm) {
<<<<<<< HEAD
    // Check if this is an ad
        if (isAdMode(frm)) {
            // For ads, use the publish_ad method
            // if (!validateAdBeforePublish(frm)) {
            //     return;
            // }
            
            frappe.confirm(
                'Are you sure you want to publish this ad?',
                function () {
                    frappe.call({
                        method: 'frappe_social.frappe_social.doctype.social_post.social_post.publish_ad',
                        args: {
                            post_name: frm.doc.name
                        },
                        freeze: true,
                        freeze_message: __('Publishing ad...'),
                        callback: function (r) {
                            if (r.message) {
                                if (r.message.success) {
                                    frappe.msgprint({
                                        message: __('Ad published successfully!'),
                                        indicator: 'green'
                                    });
                                    frm.reload_doc();
                                } else {
                                    frappe.msgprint({
                                        message: __('Ad publishing failed: ') + r.message.error_message,
                                        indicator: 'red'
                                    });
                                }
                            }
                        }
                    });
                }
            );
            return;
        }
        
        // For normal posts, use existing logic
        // if (!validateAdBeforePublish(frm)) {
        //     return;
        // }
    
        frappe.confirm(
            'Are you sure you want to publish this post now?',
            function () {
                frappe.call({
                    method: 'frappe_social.frappe_social.api.posts.publish_now',
                    args: {
                        post_name: frm.doc.name
                    },
=======
        frappe.confirm(
            __('Are you sure you want to publish post now?'),
            function () {
                frappe.call({
                    method: 'frappe_social.frappe_social.api.posts.publish_now',
                    args: { post_name: frm.doc.name },
>>>>>>> abhi/main
                    freeze: true,
                    freeze_message: __('Publishing...'),
                    callback: function (r) {
                        if (r.message) {
                            if (r.message.success) {
                                frappe.msgprint({
                                    message: __('Post published successfully'),
                                    indicator: 'green'
                                });
                            } else {
                                frappe.msgprint({
<<<<<<< HEAD
                                    message: __('Publishing failed: ') + r.message.error_message + ' Check error log',
=======
                                    message: __('Publishing failed: ') + (r.message.error_message || 'Check error log'),
>>>>>>> abhi/main
                                    indicator: 'red'
                                });
                            }
                            frm.reload_doc();
                        }
                    }
                });
            }
        );
    },

    schedule_post: function (frm) {
<<<<<<< HEAD

        if (!validateAdBeforePublish(frm)) {
            return;
        }

        const now = moment();
        const existing = frm.doc.scheduled_time ? moment(frm.doc.scheduled_time) : null;

        if (existing && existing.isAfter(now)) {
            frappe.call({
                method: 'frappe_social.frappe_social.api.posts.schedule',
                args: {
                    post_name: frm.doc.name,
                    scheduled_time: frm.doc.scheduled_time
                },
                freeze: true,
                freeze_message: __('Scheduling...'),
                callback: function (r) {
                    if (r.message?.success) {
                        const timeStr = frappe.datetime.str_to_user(frm.doc.scheduled_time);
                        frappe.msgprint({
                            message: __(
                                'Post has been scheduled and will be published on {0}.',
                                [timeStr]
                            ),
                            indicator: 'blue'
                        });
                    } else {
                        frappe.msgprint({
                            message: __('Failed to schedule: ') + (r.message?.error_message || 'Unknown error'),
                            indicator: 'red'
                        });
                    }
                    frm.reload_doc();
                }
            });
            return;
        }

        show_new_time_prompt();
=======
        const now = moment();
        const existing = frm.doc.scheduled_time ? moment(frm.doc.scheduled_time) : null;

        // 1. If valid future time exists → confirm first
        if (existing && existing.isAfter(now)) {
            const timeStr = frappe.datetime.str_to_user(frm.doc.scheduled_time);

            frappe.confirm(
                __('Schedule this post for {0}?', [timeStr]),
                () => {
                    // Confirmed → schedule
                    frappe.call({
                        method: 'frappe_social.frappe_social.api.posts.schedule',
                        args: {
                            post_name: frm.doc.name,
                            scheduled_time: frm.doc.scheduled_time
                        },
                        freeze: true,
                        freeze_message: __('Scheduling...'),
                        callback: function (r) {
                            if (r.message?.success) {
                                frappe.msgprint({
                                    message: __('Post has been Scheduled, it is set to be posted on {0}. To cancel, use cancel option on the Post page', [timeStr]),
                                    indicator: 'blue'
                                });
                            } else {
                                frappe.msgprint({
                                    message: __('Failed to schedule: ') + (r.message?.error_message || 'Unknown error'),
                                    indicator: 'red'
                                });
                            }
                            frm.reload_doc();
                        }
                    });
                },
                () => {
                    // Cancelled confirmation → show picker
                    show_new_time_prompt();
                }
            );
        }
        // 2. No time or past time → directly show picker
        else {
            show_new_time_prompt();
        }
>>>>>>> abhi/main

        function show_new_time_prompt() {
            frappe.prompt({
                label: __('Schedule Time'),
                fieldname: 'scheduled_time',
                fieldtype: 'Datetime',
<<<<<<< HEAD
                reqd: 1,
                default: frappe.datetime.now_datetime()
=======
                reqd: 1
                // No default → opens empty
>>>>>>> abhi/main
            }, function (values) {
                const selected = moment(values.scheduled_time);

                if (selected.isBefore(now)) {
<<<<<<< HEAD
                    frappe.show_alert({
                        message: __('Cannot schedule for a past time.'),
                        indicator: 'red'
                    }, 5);
                    return;
                }

=======
                    // Show error and RE-OPEN prompt after alert
                    frappe.show_alert({
                        message: __('Cannot schedule for a past time. Please select a future time.'),
                        indicator: 'red'
                    }, 5);  // auto-close after 5 seconds

                    // Give a tiny delay so alert doesn't overlap with new dialog
                    setTimeout(() => {
                        show_new_time_prompt();
                    }, 300);  // 300ms delay is usually enough

                    return;
                }

                // Valid time → schedule it
>>>>>>> abhi/main
                frappe.call({
                    method: 'frappe_social.frappe_social.api.posts.schedule',
                    args: {
                        post_name: frm.doc.name,
                        scheduled_time: values.scheduled_time
                    },
                    freeze: true,
                    freeze_message: __('Scheduling...'),
                    callback: function (r) {
                        if (r.message?.success) {
                            const timeStr = frappe.datetime.str_to_user(values.scheduled_time);
                            frappe.msgprint({
<<<<<<< HEAD
                                message: __('Post has been scheduled for {0}.', [timeStr]),
=======
                                message: __('Post has been Scheduled, it is set to be posted on {0}. To cancel, use cancel option on the Post page', [timeStr]),
>>>>>>> abhi/main
                                indicator: 'blue'
                            });
                        } else {
                            frappe.msgprint({
                                message: __('Failed to schedule: ') + (r.message?.error_message || 'Unknown error'),
                                indicator: 'red'
                            });
                        }
                        frm.reload_doc();
                    }
                });
            }, __('Schedule Post'));
        }
    },
<<<<<<< HEAD

=======
>>>>>>> abhi/main
    reschedule_post: function (frm) {
        function show_reschedule_prompt() {
            frappe.prompt({
                label: __('Scheduled Time'),
                fieldname: 'scheduled_time',
                fieldtype: 'Datetime',
                reqd: 1,
            }, function (values) {
                const selected = moment(values.scheduled_time);
                const now = moment();

                if (selected.isBefore(now)) {
                    frappe.show_alert({
                        message: __('Cannot reschedule for a past time. Please select a future time.'),
                        indicator: 'red'
                    }, 5);

                    setTimeout(() => {
<<<<<<< HEAD
                        show_reschedule_prompt();
=======
                        show_reschedule_prompt();  // ← re-open prompt
>>>>>>> abhi/main
                    }, 300);

                    return;
                }

<<<<<<< HEAD
=======
                // Valid → proceed
>>>>>>> abhi/main
                frappe.call({
                    method: 'frappe_social.frappe_social.api.posts.schedule',
                    args: {
                        post_name: frm.doc.name,
                        scheduled_time: values.scheduled_time
                    },
                    freeze: true,
                    freeze_message: __('Rescheduling...'),
                    callback: function (r) {
                        if (r.message?.success) {
                            const time_str = frappe.datetime.str_to_user(values.scheduled_time);
                            frappe.msgprint({
                                message: __('Post rescheduled for ') + time_str,
                                indicator: 'blue'
                            });
                        } else {
                            frappe.msgprint({
                                message: __('Failed to reschedule: ') + (r.message?.error_message || 'Unknown error'),
                                indicator: 'red'
                            });
                        }
                        frm.reload_doc();
                    }
                });
            }, __('Reschedule Post'));
        }

        show_reschedule_prompt();
    },

    cancel_post: function (frm) {
        frappe.confirm(
            __('Are you sure you want to cancel this scheduled post?'),
            function () {
                frappe.call({
                    method: 'frappe_social.frappe_social.api.posts.cancel',
                    args: { post_name: frm.doc.name },
                    freeze: true,
                    freeze_message: __('Cancelling...'),
                    callback: function (r) {
                        if (r.message && r.message.success) {
<<<<<<< HEAD
=======
                            // Exact message you requested
>>>>>>> abhi/main
                            frappe.msgprint({
                                message: __("Post schedule has been cancelled, however you can come back and publish it later."),
                                indicator: 'blue'
                            });

                            frm.reload_doc();
                        } else {
                            frappe.msgprint({
                                message: __('Failed to cancel post') + (r.message?.error_message || ''),
                                indicator: 'red'
                            });
                        }
                    }
                });
            }
        );
    },

    retry_post: function (frm) {
<<<<<<< HEAD
        if (isAdMode(frm)) {
            frappe.confirm(
                __('Retry publishing this failed ad?'),
                function () {
                    frappe.call({
                        method: 'frappe_social.frappe_social.doctype.social_post.social_post.publish_ad',
                        args: { post_name: frm.doc.name },
                        freeze: true,
                        freeze_message: __('Retrying...'),
                        callback: function (r) {
                            if (r.message && r.message.success) {
                                frappe.show_alert({
                                    message: __('Ad retry initiated'),
                                    indicator: 'green'
                                });
                                frm.reload_doc();
                            } else {
                                frappe.msgprint({
                                    message: __('Retry failed: ') + (r.message?.error_message || 'Check error log'),
                                    indicator: 'red'
                                });
                            }
                        }
                    });
                }
            );
            return;
        }
        
=======
>>>>>>> abhi/main
        frappe.confirm(
            __('Retry publishing this failed post?'),
            function () {
                frappe.call({
                    method: 'frappe_social.frappe_social.api.posts.publish_now',
                    args: { post_name: frm.doc.name },
                    freeze: true,
                    freeze_message: __('Retrying...'),
                    callback: function (r) {
                        if (r.message && r.message.success) {
                            frappe.show_alert({
                                message: __('Post retry initiated'),
                                indicator: 'green'
                            });
                            frm.reload_doc();
                        } else {
                            frappe.msgprint({
                                message: __('Retry failed: ') + (r.message?.error_message || 'Check error log'),
                                indicator: 'red'
                            });
                        }
                    }
                });
            }
        );
    },

    organization: function (frm) {
        frm.set_value('platform', '');
        frm.set_value('account', '');
<<<<<<< HEAD
        frm.set_value('campagin', '');
        frm.set_value('select_ad_account', '');
        frm.set_value('select_ad_set', '');
        frm.set_value('selected_facebook_page', '');

        if (frm.doc.organization) {
            apply_filters(frm);
            setup_ad_filters(frm);
            setup_campaign_filter(frm);
        }

=======
        apply_filters(frm);
>>>>>>> abhi/main
        update_account_details(frm);
    },

    platform: function (frm) {
        frm.set_value('account', '');
<<<<<<< HEAD
        frm.set_value('campagin', '');
        frm.set_value('select_ad_account', '');
        frm.set_value('select_ad_set', '');
        frm.set_value('selected_facebook_page', '');

        if (frm.doc.platform && frm.doc.organization) {
            setup_ad_filters(frm);
            setup_campaign_filter(frm);
        }

=======
>>>>>>> abhi/main
        apply_filters(frm);
        update_account_details(frm);
        update_character_count(frm);
        auto_build_utm(frm);
    },

<<<<<<< HEAD
    campagin: function (frm) {
        // Clear dependent fields
        frm.set_value('select_ad_account', '');
        frm.set_value('select_ad_set', '');
        frm.set_value('selected_facebook_page', '');

        if (frm.doc.campagin) {
            // Fetch campaign details
            frappe.call({
                method: 'frappe.client.get',
                args: {
                    doctype: 'Marketing Campaign',
                    name: frm.doc.campagin,
                    fields: ['custom_select_facebook_ad_account', 'custom_is_meta_ads', 'custom_facebook_campaign_id']
                },
                callback: function (r) {
                    if (r.message) {
                        // Only auto-populate ad account if in ad mode
                        if (isAdMode(frm)) {
                            if (!r.message.custom_is_meta_ads) {
                                frappe.msgprint({
                                    title: __('Invalid Campaign'),
                                    indicator: 'red',
                                    message: __('Selected campaign is not a Meta Ads campaign')
                                });
                                frm.set_value('campagin', '');
                                return;
                            }

                            if (r.message.custom_select_facebook_ad_account) {
                                frm.set_value('select_ad_account', r.message.custom_select_facebook_ad_account);
                            } else {
                                frappe.msgprint({
                                    title: __('Warning'),
                                    indicator: 'orange',
                                    message: __('This campaign has no associated ad account')
                                });
                            }
                        }
                        // For normal posts, campaign is just for tracking/UTM
                    }
                }
            });
        }

        // Rebuild UTM if link exists
        if (frm.doc.link) {
            auto_build_utm(frm);
        }

        setup_ad_filters(frm);
    },

    select_ad_account: function (frm) {
        // Clear dependent fields only
        frm.set_value('select_ad_set', '');
        frm.set_value('selected_facebook_page', '');

        if (frm.doc.select_ad_account) {
            // Check connection status
            frappe.call({
                method: 'frappe.client.get_value',
                args: {
                    doctype: 'Ads Account Integration',
                    filters: { name: frm.doc.select_ad_account },
                    fieldname: ['connection_status']
                },
                callback: function (r) {
                    if (r.message && r.message.connection_status !== 'Connected') {
                        frappe.msgprint({
                            title: __('Account Not Connected'),
                            indicator: 'orange',
                            message: __('This ad account is not connected. Please reconnect it.')
                        });
                    }
                }
            });

            // Refresh ad set filter
            setup_ad_filters(frm);
        }
    },

    select_ad_set: function (frm) {
        // Clear Facebook page first
        frm.set_value('selected_facebook_page', '');

        if (frm.doc.select_ad_set) {
            // Fetch Ad Set details including Facebook page
            frappe.call({
                method: 'frappe.client.get',
                args: {
                    doctype: 'Ad Set',
                    name: frm.doc.select_ad_set,
                    fields: ['adset_id', 'campaign', 'enable_ad_set', 'select_facebook_page']
                },
                callback: function (r) {
                    if (r.message) {
                        // Check if ad set has been created on Meta
                        if (!r.message.adset_id) {
                            frappe.msgprint({
                                title: __('Warning'),
                                indicator: 'orange',
                                message: __('This ad set has not been created on Meta yet')
                            });
                        }

                        // Verify campaign matches
                        if (r.message.campaign !== frm.doc.campagin) {
                            frappe.msgprint({
                                title: __('Mismatch'),
                                indicator: 'red',
                                message: __('Ad Set belongs to a different campaign')
                            });
                        }

                        // Auto-populate Facebook page from Ad Set
                        if (r.message.select_facebook_page) {
                            frm.set_value('selected_facebook_page', r.message.select_facebook_page);
                            
                            frappe.show_alert({
                                message: __(`Auto-filled Facebook Page: ${r.message.select_facebook_page}`),
                                indicator: 'green'
                            }, 3);
                        } else {
                            frappe.msgprint({
                                title: __('No Facebook Page'),
                                indicator: 'orange',
                                message: __('This ad set does not have a Facebook page selected. Please select one in the Ad Set.')
                            });
                        }
                    }
                }
            });
        }
    },

    link: function (frm) {
        auto_build_utm(frm);
=======
    link: function (frm) {
        auto_build_utm(frm)
>>>>>>> abhi/main
    },

    account: function (frm) {
        update_account_details(frm);
    },

    content: function (frm) {
        update_character_count(frm);
    },

<<<<<<< HEAD
=======

>>>>>>> abhi/main
    fetch_post_analytics: function (frm) {
        frappe.call({
            method: 'frappe_social.frappe_social.api.analytics.fetch_post_analytics_now',
            args: { post_name: frm.doc.name },
            freeze: true,
            freeze_message: __('Fetching analytics...'),
            callback: function (r) {
                if (r.message) {
                    if (r.message.success) {
                        frappe.show_alert({
                            message: __('Analytics fetched for ') + Object.keys(r.message.results || {}).join(', '),
                            indicator: 'green'
                        });
<<<<<<< HEAD
=======
                        // Optionally navigate to analytics
>>>>>>> abhi/main
                        frappe.set_route('List', 'Social Post Analytics', {
                            social_post: frm.doc.name
                        });
                    } else {
                        frappe.show_alert({
                            message: __('Failed to fetch analytics'),
                            indicator: 'red'
                        });
                    }
                }
            }
        });
    },

});

<<<<<<< HEAD
// ===========================================
// HELPER FUNCTIONS
// ===========================================

function setup_campaign_filter(frm) {
    frm.set_query('campagin', function () {
        let filters = {};

        if (isAdMode(frm)) {
            // For ad mode, show only Meta Ads campaigns (custom_is_meta_ads = 1)
            filters['custom_is_meta_ads'] = 1;
        } else {
            // For normal posts (is_post, is_reel, is_story), show only non-Meta Ads campaigns
            if (frm.doc.is_post || frm.doc.is_reel || frm.doc.is_story) {
                filters['custom_is_meta_ads'] = 0;
            }
        }

        return { filters: filters };
    });
}


function setup_ad_filters(frm) {
    if (!isAdMode(frm)) return;

    frm.set_query('select_ad_account', function () {
        let filters = {};

        if (frm.doc.platform) {
            filters['platform'] = frm.doc.platform;
        }

        if (frm.doc.organization) {
            // Changed from 'organization' to 'organisation' (with 's')
            filters['organisation'] = frm.doc.organization;
        }

        filters['connection_status'] = 'Connected';

        return { filters: filters };
    });

    frm.set_query('select_ad_set', function () {
        if (!frm.doc.campagin) {
            frappe.msgprint(__('Please select a campaign first'));
            return { filters: { 'name': ['=', ''] } };
        }

        return {
            filters: {
                'campaign': frm.doc.campagin
            }
        };
    });
}


let live_interval = null;

function start_live_character_count(frm) {
    if (live_interval) clearInterval(live_interval);

=======
let live_interval = null;

function start_live_character_count(frm) {
    // Clear any existing interval
    if (live_interval) clearInterval(live_interval);

    // Check every 100ms if content changed
>>>>>>> abhi/main
    live_interval = setInterval(() => {
        if (frm.doc.content !== frm.last_content_value) {
            frm.last_content_value = frm.doc.content;
            update_character_count(frm);
        }
    }, 100);

<<<<<<< HEAD
    frm.last_content_value = frm.doc.content || '';
}

=======
    // Store initial value
    frm.last_content_value = frm.doc.content || '';
}

// Stop interval when leaving form (good practice)
>>>>>>> abhi/main
$(document).on('form-unload', function (event, frm) {
    if (frm.doctype === 'Social Post' && live_interval) {
        clearInterval(live_interval);
    }
});

function update_character_count(frm) {
    let content = frm.doc.content || '';
<<<<<<< HEAD
=======
    // Strip HTML for plain text count
>>>>>>> abhi/main
    let div = document.createElement('div');
    div.innerHTML = content;
    let text = div.textContent || div.innerText || '';
    let count = text.length;

    const limits = {
        'Twitter': 280,
        'LinkedIn': 3000,
        'Facebook': 63206,
        'Instagram': 2200,
        'YouTube': 5000
    };

    let platform = frm.doc.platform || '';
    let limit = limits[platform] || 0;
    let isExceeded = count > limit;

<<<<<<< HEAD
=======
    // Function to apply the correct colors based on current theme
>>>>>>> abhi/main
    function applyColors() {
        const isDark = document.documentElement.getAttribute('data-theme').includes('dark');

        let textColor;
        if (isExceeded) {
<<<<<<< HEAD
            textColor = isDark ? '#ff6b6b' : '#c62828';
        } else {
            textColor = isDark ? '#ffffff' : '#000000';
=======
            textColor = isDark ? '#ff6b6b' : '#c62828';        // Bright red / Dark red
        } else {
            textColor = isDark ? '#ffffff' : '#000000';        // Light gray / Dark gray
>>>>>>> abhi/main
        }

        const message = isExceeded ?
            `Exceeded limit: ${platform} (${count}/${limit})` :
            `Character limit: ${platform} (${count}/${limit})`;

        const html_content = `
<<<<<<< HEAD
            <div style="display: flex; justify-content: flex-end; align-items: center;">
                <div style="display: flex; align-items: center; color: ${textColor}; font-weight: 400; font-size: 12px;">
=======
            <div style="
                display: flex;
                justify-content: flex-end;
                align-items: center;
            ">
                <div style="
                    display: flex;
                    align-items: center;
                    color: ${textColor};
                    font-weight: 400;
                    font-size: 12px;
                ">
>>>>>>> abhi/main
                    <span>${message}</span>
                </div>
            </div>
        `;

        frm.get_field('character_limit').$wrapper.html(html_content);
    }

<<<<<<< HEAD
    applyColors();
    frm.page.wrapper.on('theme-change', applyColors);

=======
    // Initial apply
    applyColors();
    frm.page.wrapper.on('theme-change', applyColors);

    // Optional: Also listen to attribute change as fallback (covers most cases)
>>>>>>> abhi/main
    const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.type === 'attributes' && mutation.attributeName === 'data-theme') {
                applyColors();
            }
        });
    });

    observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-theme']
    });
}

function apply_filters(frm) {
    filter_platform_field(frm);
    filter_account_field(frm);
}

function filter_platform_field(frm) {
    const organization = frm.doc.organization;

    frm.set_df_property('platform', 'options', ['']);

    if (!organization) {
        update_account_details(frm);
        return;
    }

    frappe.call({
        method: "frappe_social.frappe_social.doctype.social_post.social_post.get_platforms_for_organization",
        args: { organization: organization },
        callback: function (r) {
            let platforms = r.message || [];
            let options = [''];
            if (platforms.length > 0) {
                options = options.concat(platforms);
            }
            frm.set_df_property('platform', 'options', options);

            if (frm.doc.platform && !platforms.includes(frm.doc.platform)) {
                frm.set_value('platform', '');
            }

            update_account_details(frm);
        },
        error: function () {
            frappe.msgprint("Failed to load platforms.");
            update_account_details(frm);
        }
    });
}

function filter_account_field(frm) {
    const organization = frm.doc.organization;
    const platform = frm.doc.platform;

<<<<<<< HEAD
    if (!organization || !platform || isAdMode(frm)) {
        frm.set_query('account', () => ({ filters: { name: ["in", []] } }));
        if (isAdMode(frm)) {
            frm.set_value('account', '');
        }
=======
    if (!organization || !platform) {
        frm.set_query('account', () => ({ filters: { name: ["in", []] } }));
        frm.set_value('account', '');
>>>>>>> abhi/main
        update_account_details(frm);
        return;
    }

    frm.set_query('account', () => ({
        filters: {
            organization: organization,
            platform: platform,
            enabled: 1,
            connection_status: 'Connected'
        }
    }));

    update_account_details(frm);
}

function update_account_details(frm) {
    const org = frm.doc.organization || "Not selected";
    const platform = frm.doc.platform || "Not selected";
    const account = frm.doc.account;
<<<<<<< HEAD
    const html_field = frm.get_field('html');
=======
    const html_field = frm.get_field('html'); // CHANGE TO YOUR ACTUAL HTML FIELD NAME
>>>>>>> abhi/main

    if (!html_field) return;

    async function renderHTML() {
        const themeAttr = document.documentElement.getAttribute('data-theme') || '';
        const isDark = themeAttr.includes('dark');

        const colors = {
            containerBg: isDark ? '#1b1a1aff' : '#ffffff',
            containerBorder: isDark ? '#4a5568' : '#e2e8f0',
            containerShadow: isDark ? '0 4px 12px rgba(0,0,0,0.4)' : '0 4px 12px rgba(0,0,0,0.1)',
<<<<<<< HEAD
            textSecondary: isDark ? '#ffffff' : '#000000',
            textHeading: isDark ? '#ffffff' : '#09223a',
=======
            // textPrimary: isDark ? '#e2e8f0' : '#4a5568',
            textSecondary: isDark ? '#ffffff' : '#000000',
            textHeading: isDark ? '#ffffff' : '#09223a',
            platformColor: isDark ? '#abcde6' : '#0c466d',
>>>>>>> abhi/main
            placeholderText: isDark ? '#a0aec0' : '#7f8c8d',
            placeholderBorder: isDark ? '#4a5568' : '#cbd5e1',
            errorColor: isDark ? '#d48d8dff' : '#e74c3c',
            fallbackText: isDark ? '#e2e8f0' : '#718096'
        };

        let html_content = '';

<<<<<<< HEAD
        if (!account || isAdMode(frm)) {
            html_content = `
                <div style="padding: 10px; border: 1px dashed ${colors.placeholderBorder}; border-radius: 8px; 
                            color: ${colors.placeholderText}; font-style: italic; text-align: center; font-size: 14px;">
                    ${isAdMode(frm) ? 'Ad mode - Use Ad Account settings' : 'Select an Organization → Platform → Account to see details here'}
                </div>`;
        } else {
            try {
                const response = await frappe.db.get_doc('Social Integration', account);
                const integration = response;
=======
        if (!account) {
            html_content = `
                <div style="padding: 10px; border: 1px dashed ${colors.placeholderBorder}; border-radius: 8px; 
                            color: ${colors.placeholderText}; font-style: italic; text-align: center; font-size: 14px;">
                    Select an Organization → Platform → Account to see details here
                </div>`;
        } else {
            try {
                // CORRECT client-side way to fetch a single doc
                const response = await frappe.db.get_doc('Social Integration', account);
                const integration = response; // In newer versions it's direct, in older it's response.message
>>>>>>> abhi/main

                const profile_image = integration.profile_image || '';
                const account_name = integration.account_name || '—';
                const account_description = integration.account_description || '—';

                let img_html = '';
                if (profile_image) {
<<<<<<< HEAD
                    img_html = `<img src="${profile_image}" alt="Profile" style="width: 80px; height: 80px; border-radius: 50%; object-fit: cover; display: block;">`;
=======
                    img_html = `<img src="${profile_image}" alt="Profile" style="width: 80px; height: 80px; border-radius: 50%; object-fit: cover; display: block; ">`;
>>>>>>> abhi/main
                } else {
                    img_html = `<div style="width: 80px; height: 80px; border-radius: 50%; background: linear-gradient(135deg, ${colors.platformColor}, ${isDark ? '#4299e1' : '#3182ce'}); 
                                color: ${colors.fallbackText}; display: flex; align-items: center; justify-content: center; 
                                font-size: 28px; font-weight: bold; margin: 0 auto 15px;">
                        ${account_name.charAt(0).toUpperCase() || '?'}
                    </div>`;
                }

                html_content = `
                    <div>
                        <header style="color: red; text-align: center;">
                            <p><strong>Please look at these details to ensure that you have selected the right account</strong></p>
                        </header>

<<<<<<< HEAD
                        <div style="padding: 20px; border-radius: 12px; background-color: ${colors.containerBg}; 
                                    box-shadow: ${colors.containerShadow}; border: 1px solid ${colors.containerBorder}; margin: 10px 0;">
                            <div style="display: flex; align-items: flex-start; gap: 40px; flex-wrap: wrap;">
                                ${img_html}

                                <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px 50px; flex: 1; 
                                            font-size: 14px; line-height: 1.8; min-width: 600px; margin-top: 28px;">
                                    
                                    <div>
                                        <strong>Organization :</strong>
                                        <span style="color: ${colors.textSecondary}; margin-left: 8px;">${org}</span>
                                    </div>
                                    <div>
                                        <strong>Platform :</strong>
                                        <span style="color: ${colors.textSecondary}; font-weight: 600; margin-left: 8px;">${platform}</span>
                                    </div>
                                    <div>
                                        <strong>Account :</strong>
                                        <span style="color: ${colors.textSecondary}; margin-left: 8px;">${account}</span>
=======
                        <div style="
                            padding: 20px;
                            border-radius: 12px;
                            background-color: ${colors.containerBg};
                            box-shadow: ${colors.containerShadow};
                            border: 1px solid ${colors.containerBorder};
                            margin: 10px 0;
                        ">
                            <div style="display: flex; align-items: flex-start; gap: 40px; flex-wrap: wrap;">
                                <!-- Profile Image -->
                                ${img_html}

                                <!-- Three Columns Layout -->
                                <div style="
                                    display: grid;
                                    grid-template-columns: repeat(3, 1fr);
                                    gap: 20px 50px;
                                    flex: 1;
                                    font-size: 14px;
                                    line-height: 1.8;
                                    min-width: 600px;
                                ">
                                    <!-- Column 1: Organization & Platform -->
                                    <div style="margin-top: 10px;">
                                        <div style="margin-bottom: 12px;">
                                            <strong>Organization :</strong>
                                            <span style="color: ${colors.textSecondary}; margin-left: 8px;">${org}</span>
                                        </div>
                                        <div>
                                            <strong>Platform :</strong>
                                            <span style="color: ${colors.platformColor}; font-weight: 600; margin-left: 8px;">${platform}</span>
                                        </div>
                                    </div>

                                    <!-- Column 2: Account ID & Account Name -->
                                    <div style="margin-top: 10px;">
                                        <div style="margin-bottom: 12px;">
                                            <strong>Account ID :</strong>
                                            <span style="color: ${colors.textSecondary}; margin-left: 8px;">${account}</span>
                                        </div>
                                        <div>
                                            <strong>Account Name :</strong>
                                            <span style="font-weight: 600; color: ${colors.textHeading}; margin-left: 8px;">${account_name}</span>
                                        </div>
                                    </div>

                                    <!-- Column 3: Description - properly aligned and wrapped -->
                                    <div style="display: flex; align-items: flex-start; margin-top: 10px;">
                                        <strong style="flex-shrink: 0;">Description :</strong>
                                        <span style="
                                            color: ${colors.textSecondary};
                                            margin-left: 8px;
                                            word-break: break-word;
                                            overflow-wrap: anywhere;
                                            line-height: 1.6;
                                        ">
                                            ${account_description || '—'}
                                        </span>
>>>>>>> abhi/main
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
            } catch (err) {
                html_content = `
                    <div style="padding: 20px; border-radius: 8px; color: ${colors.errorColor}; text-align: center; font-size: 14px;">
                        Unable to load account details.<br><small>${err.message || 'Permission denied or document not found'}</small>
                    </div>`;
            }
        }

<<<<<<< HEAD
        html_field.html(html_content);
    }

    renderHTML();

=======
        // Safely update HTML
        html_field.html(html_content);
    }

    // Initial render
    renderHTML();

    // Re-render when relevant fields change
>>>>>>> abhi/main
    ['organization', 'platform', 'account'].forEach(field => {
        frm.fields_dict[field]?.input?.addEventListener('change', renderHTML);
    });

<<<<<<< HEAD
=======
    // Theme change handling
>>>>>>> abhi/main
    frm.page.wrapper.on('theme-change', renderHTML);

    const observer = new MutationObserver(() => renderHTML());
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
}

frappe.ui.form.on('Social Post Media', {
<<<<<<< HEAD
    file: function (cdt, cdn) {
        let row = frappe.get_doc(cdt, cdn);

        if (!row.file) return;

        frappe.db.get_value(
            'File',
            { file_url: row.file },
            ['file_size', 'file_type'],
            (r) => {
                if (r) {
                    frappe.model.set_value(cdt, cdn, 'file_size', r.file_size);
                    frappe.model.set_value(cdt, cdn, 'file_type', r.file_type);
=======
    file: function (frm, cdt, cdn) {
        let row = frappe.get_doc(cdt, cdn);


        if (!frm.doc.file) return;

        frappe.db.get_value(
            'File',
            { file_url: frm.doc.file },
            ['file_size', 'file_type'],
            (r) => {
                if (r) {
                    frm.set_value('file_size', r.file_size);
                    frm.set_value('file_type', r.file_type);
>>>>>>> abhi/main
                }
            }
        );
    }
});

let utm_build_timeout = null;

function auto_build_utm(frm) {
<<<<<<< HEAD
=======
    // Clear any existing timeout
>>>>>>> abhi/main
    if (utm_build_timeout) {
        clearTimeout(utm_build_timeout);
    }

    if (!frm.doc.link) {
        return;
    }

    utm_build_timeout = setTimeout(() => {
        auto_build_utm_url(frm);
    }, 1000);
}

function auto_build_utm_url(frm) {
<<<<<<< HEAD
=======
    // Only auto-build if we have the necessary info
>>>>>>> abhi/main
    if (!frm.doc.link) {
        return;
    }

<<<<<<< HEAD
=======
    // Validate and fix URL format
>>>>>>> abhi/main
    let link = frm.doc.link.trim();
    let url;

    try {
<<<<<<< HEAD
        url = new URL(link);
    } catch (e) {
        if (!link.startsWith('http://') && !link.startsWith('https://')) {
            try {
                url = new URL('https://' + link);
            } catch (e2) {
=======
        // Try to parse the URL
        url = new URL(link);
    } catch (e) {
        // If it fails, try adding https://
        if (!link.startsWith('http://') && !link.startsWith('https://')) {
            try {
                // Add https:// for url_build, but DON'T update the link field
                url = new URL('https://' + link);

            } catch (e2) {

>>>>>>> abhi/main
                return;
            }
        } else {
            return;
        }
<<<<<<< HEAD
    }

    let utm_source = '';
    let utm_medium = 'social';
    let utm_campaign = '';
    let utm_postname = '';

    if (frm.doc.platform) {
        utm_source = frm.doc.platform.toLowerCase();
    }

    if (frm.doc.post_name) {
        utm_postname = frm.doc.post_name.toLowerCase();
    }

    if (frm.doc.campagin) {
        frappe.db.get_value('Marketing Campaign', frm.doc.campagin, 'name', (r) => {
            if (r && r.name) {
                utm_campaign = r.name.toLowerCase().replace(/\s+/g, '_');
                build_and_set_url(frm, url, utm_source, utm_medium, utm_campaign, utm_postname);
            } else {
                build_and_set_url(frm, url, utm_source, utm_medium, utm_campaign, utm_postname);
            }
        });
    } else {
        build_and_set_url(frm, url, utm_source, utm_medium, utm_campaign, utm_postname);
    }
}

function build_and_set_url(frm, url, utm_source, utm_medium, utm_campaign, utm_postname) {
    if (!utm_source || !utm_campaign) {
        let missing = [];
        if (!utm_source) missing.push('Platform');
        if (!utm_campaign) missing.push('Campaign');

        frappe.show_alert({
            message: __('⚠️ Cannot build UTM URL. Missing: ') + missing.join(', '),
            indicator: 'orange'
        }, 5);
        return;
    }

    if (utm_source) url.searchParams.set('utm_wsource', utm_source);
    if (utm_medium) url.searchParams.set('utm_wmedium', utm_medium);
    if (utm_campaign) url.searchParams.set('utm_wcampaign', utm_campaign);
    if (utm_postname) url.searchParams.set('utm_wpostname', utm_postname);

    const built_url = url.toString();

    if (frm.doc.url_build !== built_url) {
        frm.set_value('url_build', built_url);
    }
}
=======

        // Auto-fill UTM parameters
        let utm_source = '';
        let utm_medium = 'social';
        let utm_campaign = '';
        let utm_postname = '';

        // Get utm_source from platform
        if (frm.doc.platform) {
            utm_source = frm.doc.platform.toLowerCase();
        }

        if (frm.doc.post_name) {
            utm_postname = frm.doc.post_name.toLowerCase();
        }

        // Get utm_campaign from campaign field
        if (frm.doc.campagin) {
            frappe.db.get_value('Marketing Campaign', frm.doc.campagin, 'name', (r) => {
                if (r && r.name) {
                    utm_campaign = r.name.toLowerCase().replace(/\s+/g, '_');
                    build_and_set_url(frm, url, utm_source, utm_medium, utm_campaign, utm_postname);
                } else {
                    build_and_set_url(frm, url, utm_source, utm_medium, utm_campaign, utm_postname);
                }
            });
        } else {
            build_and_set_url(frm, url, utm_source, utm_medium, utm_campaign, utm_postname);
        }
    }

    // Build and set the URL
    function build_and_set_url(frm, url, utm_source, utm_medium, utm_campaign, utm_postname) {
        // Only build if we have at least source and medium
        if (!utm_source || !utm_campaign) {
            let missing = [];
            if (!utm_source) missing.push('Platform');
            if (!utm_campaign) missing.push('Campaign');

            frappe.show_alert({
                message: __('⚠️ Cannot build UTM URL. Missing: ') + missing.join(', '),
                indicator: 'orange'
            }, 5);
            return;
        }

        // Add UTM parameters
        if (utm_source) url.searchParams.set('utm_wsource', utm_source);
        if (utm_medium) url.searchParams.set('utm_wmedium', utm_medium);
        if (utm_campaign) url.searchParams.set('utm_wcampaign', utm_campaign);
        if (utm_postname) url.searchParams.set('utm_wpostname', utm_postname);

        const built_url = url.toString();

        // Only update if it's different
        if (frm.doc.url_build !== built_url) {
            frm.set_value('url_build', built_url);

            // Show detailed notification
            let params_text = `${utm_source}/${utm_medium}`;
            if (utm_campaign) params_text += `/${utm_campaign}`;
            if (utm_postname) params_text += `/${utm_postname}`;

        }
    }
}
>>>>>>> abhi/main
