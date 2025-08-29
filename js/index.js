





$(document).ready(function () {

    $('.clients-grid').owlCarousel({
        loop: true,
        margin: 10,
        nav: false,
        dots: false,
        autoplay: true,              // ✅ correct option
        autoplayTimeout: 2000,       // 2 seconds delay
        autoplayHoverPause: true,    // pause on hover
        responsive: {
            0: {
                items: 1
            },
            600: {
                items: 3
            },
            1000: {
                items: 5
            }
        }
    });
    $('.testimonials-carousel').owlCarousel({
        loop: true,
        margin: 10,
        nav: false,
        dots: false,
        autoplay: true,              // ✅ correct option
        autoplayTimeout: 2000,       // 2 seconds delay
        autoplayHoverPause: true,    // pause on hover
        responsive: {
            0: {
                items: 1
            },
            600: {
                items: 2
            },
            1000: {
                items: 3
            }
        }
    });

    $("a[href^='#']").not('.logo').on("click", function (e) {
        e.preventDefault(); // default jump रोक देगा

        var target = $($(this).attr("href")); // जिस section पर जाना है
        if (target.length) {
            $("html, body").animate(
                {
                    scrollTop: target.offset().top - 80 // 50px ऊपर रुकेगा
                },
                600 // speed in ms
            );
        }
    });


    // $('.navigation ul li').click(function () {
    //     $('.navigation ul li').removeClass('activeTab')
    //     $(this).addClass('activeTab')
    // })
    // $('.toggleBar').click(function () {
    //     $('.rightSec').not($(this).closest('.cardBody').find('.rightSec')).slideUp();
    //     $(this).closest('.cardBody').find('.rightSec').slideToggle();
    //     let $img = $(this).find('img');
    //     if ($img.hasClass('rotated')) {
    //         $img.removeClass('rotated').css('transform', 'rotate(0deg)');
    //     } else {
    //         $img.addClass('rotated').css('transform', 'rotate(180deg)');
    //     }
    // })

    $('.hamburger').click(function () {
        $(this).toggleClass('active');
        $('.mobile-menu').toggleClass('active');
    })


    var date = new Date();
    var m = date.getMonth(),
        d = date.getDate(),
        y = date.getFullYear();
    var defaultyear = y - 23;
    $('#dob').datepicker({
        dateFormat: 'yy-mm-dd',
        changeMonth: true,
        changeYear: true,
        yearRange: "-58:+0",
        maxDate: "-21y",
        defaultDate: new Date(defaultyear, m, d)
    });

    $('.form-control').not('.fakeinput').on('keyup blur', function (e) {
        $(this).closest('.form-group').removeClass('has-error');
        $(this).removeClass("invalid");
    });


    $('select').select2();
    $('select').on('change', function () {
        $(this).closest('.form-group').removeClass('has-error');
    })
    $('.submitBtn').click(function () {
        if (!$('#consent').is(':checked')) {
            $('#consent-error').show()
        } else {
            $('#consent-error').hide()
        }
    });

    $('#consent').click(function () {
        if ($(this).is(':checked')) {
            $('#consent-error').hide()
        } else {
            $('#consent-error').show()
        }
    })
    $.validator.addMethod(
        "validateAlphaOnly",
        function (value, element) {
            return this.optional(element) || value.match(/^[a-zA-Z\s]+$/);
        },
        "Special character and integers not allowed."
    );

    $.validator.addMethod("onlyNumberic", function (value, element) {
        return this.optional(element) || value.match(/^[0-9]+$/);
    }, "Accept Only Numberic!");


    $.validator.addMethod(
        "mobileNumber",
        function (value, element) {
            return (
                this.optional(element) ||
                (value.match(/^[6-9]\d+$/) && value.length >= 10)
            );
        },
        "Invalid mobile number!"
    );
    $.validator.addMethod(
        "email",
        function (value, element) {
            return (
                this.optional(element) ||
                /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(
                    value
                )
            );
        },
        "Please enter valid email id!"
    );

    $.validator.addMethod(
        "PanNo",
        function (value, element) {
            var letters = /^[a-zA-Z]{5}\d{4}[a-zA-Z]{1}$/;
            if (value.match(letters)) {
                return true;
            } else {
                return false;
            }
        },
        "* Invalid PAN No"
    );

    $.validator.addMethod("onlyCharSpace", function (value, element) {
        return this.optional(element) || value.match(/^[a-zA-Z ]+$/);
    }, "Accept Only Alphabets!");

    $.validator.addMethod("full_name", function (value, element) {
        value = $.trim(value);
        value = value.replace(/\s\s+/g, ' ');
        return this.optional(element) || /^[a-zA-Z][a-zA-Z\s]*$/.test(value);
    }, 'Please enter valid full name!');

    $.validator.addMethod("minmaxwords", function (value, element, param) {
        value = $.trim(value);
        value = value.replace(/\s\s+/g, ' ');
        var words = value.split(' ');
        return words.length >= param[0] && words.length <= param[1];
    }, "Name should contain min {0} and max {1} words.");


    $.validator.addMethod(
        "addWhiteSpace",
        function (value, element) {
            if (value.trim().indexOf(" ") == -1) {
                return false;
            } else {
                return true;
            }
        },
        "* Please Enter Full Name."
    );

    $("#personalDetails").validate({
        ignore: [],
        errorClass: "invalid",
        errorPlacement: function (error, element) {
            var errorText = error.text();
            if (element.closest(".form-group").find(".help-block").length < 1) {
                element
                    .closest(".form-group")
                    .append('<span class="help-block">');
            }
            element.closest(".form-group").addClass("has-error");
            element.closest(".form-group").find(".help-block").html(errorText);
        },
        highlight: function (element, errorClass) {
            $(element)
                .addClass(errorClass)
                .parent()
                .prev()
                .children("select")
                .addClass(errorClass);
            if (
                $(element).attr("type") == "radio" ||
                $(element).attr("type") == "checkbox"
            ) {
                $(element).parent().parent().addClass(errorClass);
            }
        },
        rules: {
            fullName: {
                required: true,
                full_name: true,
                minlength: 3,
                maxlength: 30
            },

            mobile: {
                required: true,
                mobileNumber: true,
            },
            email: {
                required: true,
                email: true,
            },
            pan: {
                required: true,
                PanNo: true,
            },
            dob: {
                required: true,
            },
            loanType: {
                required: true,
            },

            consent: {
                required: true,
            },
        },
        messages: {
            tenure: {
                required: "Please select Tenure.",
            },
            fullName: {
                required: "Please enter Full Name.",
                minlength: "Min 3 and Max 30 characters.",
                maxlength: "Min 3 and Max 30 characters."
            },
            mobile: {
                required: "Please enter Mobile Number.",
                minlength: "Mobile Number should be of 10 numbers.",
                maxlength: "Mobile Number should be of 10 numbers."
            },
            emailId: {
                required: "Please enter Email ID.",
                maxlength: "Max length is 50 chars."
            },
            PANcard: {
                required: 'Please Enter PAN No.'
            },
            dob: {
                required: 'Please enter DOB',
            },
            gender: {
                required: 'Please select gender',
            },
            consent: {
                required: 'Please Accept T&C',
            },

        },
        submitHandler: function (form, event) {
            alert('form submitted');
            event.preventDefault(); // default submit रोकने के लिए

            var formData = $(form).serializeArray();
            var obj = {};
            $.each(formData, function (i, field) {
                obj[field.name] = field.value;
            });

            console.log("Form Data Object:", obj);

        },
    });
}) //jquery fn end


function numOnly(evt) {
    var k;
    document.all ? (k = evt.keyCode) : (k = evt.which);
    return k == 0 || k == 9 || k == 8 || k == 32 || (k >= 48 && k <= 57);
}
function CharsetKeyOnly(evt) {
    var k;
    document.all ? (k = evt.keyCode) : (k = evt.which);
    return (
        (k > 64 && k < 91) ||
        (k > 96 && k < 123) ||
        k == 8 ||
        k == 32 ||
        k == 0 ||
        k == 9
    );
}