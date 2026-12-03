jQuery("body").on("click", '#getstart-welcome-notice .notice-dismiss', function (event) {
    event.preventDefault();

    jQuery.ajax({
      type: 'POST',
      url: ajaxurl,
      data: {
          action: 'books_printing_dismissed_notice',
          nonce: booksPrintingNotice.nonce,
      },
      success: function () {
          // Remove the notice on success
          jQuery('#getstart-welcome-notice').remove();
      }
    });
  }
)