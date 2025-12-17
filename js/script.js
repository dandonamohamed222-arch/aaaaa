const signUpButton = document.getElementById('signUpButton');  
// بيجيب زرار Sign Up من الصفحة باستخدام الـ ID بتاعه
// وهستخدمه علشان لما نضغط عليه نفتح فورم التسجيل

const signInForm = document.getElementById('signIn');  
// بيجيب فورم تسجيل الدخول (Sign In form) من خلال الـ ID بتاعه
// وده اللي هنخبيه لما المستخدم يختار يعمل حساب جديد

const signUpForm = document.getElementById('signUp');  
// بيجيب فورم التسجيل (Sign Up form) من خلال الـ ID بتاعه
// وده اللي هنظهره للمستخدم لما يضغط على Sign Up



signUpButton.addEventListener('click', function () {  
// هنا بنسمع ضغطة الزرار Sign Up
// يعني الكود ده هيشتغل لما المستخدم يضغط على الزرار

    signInForm.style.display = "none";  
    // بنخفي فورم تسجيل الدخول لأنه مش محتاجه دلوقتي

    signUpForm.style.display = "block";  
    // بنظهر فورم إنشاء حساب جديد علشان المستخدم يبدأ يسجّل
});