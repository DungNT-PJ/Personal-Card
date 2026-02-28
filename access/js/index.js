const $ = document.querySelector.bind(document)
const $$ = document.querySelectorAll.bind(document)
const data = {}

const getParentElement = (parentClass, current) => {
    if (!current.parentElement) return null;
    else {
        if (current.parentElement.classList.contains(parentClass))
            return current.parentElement;
        else return getParentElement(parentClass, current.parentElement)
    }
}

const validateData = (type, currentElement = null) => {
    const handleErrorMessage = (message, currentElement, checkData) => {
        const errorElement = getParentElement('body__input--item', currentElement).querySelector('.errormessage');
        if (!checkData) {
            errorElement.innerText = message;
            currentElement.classList.add("invalid");
        }
        else {
            errorElement.innerText = "";
            currentElement.classList.remove("invalid");
            data[type] = currentElement.value;
        }
        return checkData;
    }
    if (type === "gender") {
        const genderValue = $('.gender__list .gender:checked')?.value;
        return handleErrorMessage("Gender cannot be blank!", $('.gender__list .gender'), !!genderValue);
    }
    else {
        switch (type) {
            case "fullname": return handleErrorMessage("Fulllname cannot be blank!", currentElement, !!currentElement.value);
            case "birthday": {
                if (!currentElement.value)
                    return handleErrorMessage("Birthday cannot be blank!", currentElement, !!currentElement.value);
                else {
                    const birthdayValue = new Date(currentElement.value);
                    const today = new Date();
                    const age = today.getFullYear() - birthdayValue.getFullYear();
                    return handleErrorMessage("Age must be between 13 and 100!", currentElement, age >= 13 && age <= 100)
                }
            }
            case "email": {
                if (!currentElement.value)
                    return handleErrorMessage("Email cannot be blank!", currentElement, !!currentElement.value)
                else {
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    return handleErrorMessage("Email is invalid!", currentElement, emailRegex.test(currentElement.value))
                }
            }
            case "phonenumber": {
                if (!currentElement.value)
                    return handleErrorMessage("Phone number cannot be blank!", currentElement, !!currentElement.value);
                else {
                    const phoneNumberRegex = /^\+?[0-9]{7,15}$/;
                    return handleErrorMessage("Phonenumber is invalid!", currentElement, phoneNumberRegex.test(currentElement.value))
                }
            }
            case "occupation": return handleErrorMessage("Occupation cannot be blank!", currentElement, !!currentElement.value);
            default: break;
        }
    }
}


(function handleChooseAvatar() {
    const avtList = $$('.avatar__list .avatar');
    avtList.forEach((avatar) => {
        avatar.onclick = () => {
            $('.avatar__list .avatar.avatar__item--chosen').classList.remove('avatar__item--chosen');
            avatar.classList.add("avatar__item--chosen");
        }
    })
})()

const createCard = (data) => {
    $('.card__avatar').src = data.avatar;
    $('.card__fullname').innerText = data.fullname.trim() ? data.fullname.trim() : "Your fullname";
    $('.card__occupation').innerText = data.occupation.trim() ? data.occupation.trim() : "Your occupation";
    $('.card__email').innerText = data.email.trim() ? data.email.trim() : "Your email";
    $('.card__phonenumber').innerText = data.phonenumber.trim() ? data.phonenumber.trim() : "Your phone number";
    $('.card__birthday').innerText = data.birthday.trim() ? data.birthday.trim() : "Your birthday";
    $('.card__gender').innerText = data.gender.trim() ? data.gender.trim() : "Your gender";
    $('.card__hobbies').innerText = data.hobbies;
    if (data.hobbies === "No hobbies provided") $('.card__hobbies').classList.add('blank');
    else $('.card__hobbies').classList.remove('blank');
}

const submit = () => {
    const inputs = [
        { type: "fullname", currentElement: $('.body__input--item #fullname') },
        { type: "birthday", currentElement: $('.body__input--item #birthday') },
        { type: "gender", currentElement: null },
        { type: "email", currentElement: $('.body__input--item #email') },
        { type: "phonenumber", currentElement: $('.body__input--item #phonenumber') },
        { type: "occupation", currentElement: $('.body__input--item #occupation') },
    ]
    let isValid = true;
    inputs.forEach((inputElement) => {
        if (!validateData(inputElement.type, inputElement.currentElement)) isValid = false;
    })

    data.hobbies = $('.body__input--item #hobbies').value ? $('.body__input--item #hobbies').value.split(', ') : "No hobbies provided";
    data.avatar = $('.body__input--item .avatar__list .avatar.avatar__item--chosen').src;
    data.gender = $('.gender__list .gender:checked')?.value;

    if (isValid) {
        createCard(data)
    }
}

const reset = () => {
    $('.body__input--item #fullname').value = ""
    $('.body__input--item #birthday').value = ""
    $$('.gender__list .gender').forEach(radio => radio.checked = false);
    $('.body__input--item #email').value = ""
    $('.body__input--item #phonenumber').value = ""
    $('.body__input--item #occupation').value = ""
    $('.body__input--item #hobbies').value = ""
    $('.body__input--item .avatar__list .avatar.avatar__item--chosen').classList.remove('avatar__item--chosen');
    $('.body__input--item .avatar__list .avatar').classList.add('avatar__item--chosen');

    data.avatar = "./access/img/avatar_list/avatar_default.jpg"
    data.fullname = ""
    data.birthday = ""
    data.email = ""
    data.phonenumber = ""
    data.occupation = ""
    data.hobbies = "No hobbies provided"
    data.gender = "";
    createCard(data);
}




