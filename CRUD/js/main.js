var courseName = document.getElementById('courseName');
var courseCode = document.getElementById('courseCode');
var coursePrice = document.getElementById('coursePrice');
var courseDescription = document.getElementById('courseDescription');
var tableBody = document.getElementById('tableBody');
var courseSearch = document.getElementById('courseSearch');
var addBtn = document.getElementById('addBtn');
var updateBtn = document.getElementById('updateBtn');
var nameError = document.getElementById('nameError');
var codeError = document.getElementById('codeError');
var priceError = document.getElementById('priceError');

var coursesList = [];

if(JSON.parse(localStorage.getItem('courses'))){
  coursesList = JSON.parse(localStorage.getItem('courses'));
}
displayCourse();

function createCourse(){
  if(validateAll()){
    var course = {
        name: courseName.value,
        code: courseCode.value,
        price: coursePrice.value,
        description: courseDescription.value
    };
    coursesList.push(course);
    localStorage.setItem('courses', JSON.stringify(coursesList));
    displayCourse();
    clearValue();
  }
}

function displayCourse(){
  var box = '';
  for(var i = 0; i < coursesList.length; i++){
    box += `<tr>
              <th scope="row">${i + 1}</th>
              <td>${coursesList[i].name}</td>
              <td>${coursesList[i].code}</td>
              <td>${'$' + coursesList[i].price}</td>
              <td>${coursesList[i].description}</td>
              <td>
                <button onclick="editCourse(${i})" class="btn bg-warning">Edit</button>
                <button onclick="deleteCourse(${i})" class="btn bg-danger">Delete</button>
              </td>
            </tr>`
  }
    tableBody.innerHTML = box;
}

function clearValue(){
  courseName.value = '';
  courseCode.value = '';
  coursePrice.value = '';
  courseDescription.value = '';
}

function deleteCourse(index){
  coursesList.splice(index, 1);
  localStorage.setItem('courses',JSON.stringify(coursesList));
  displayCourse();
}

function searchCourse(){
  var search = courseSearch.value.toLowerCase();
  var box = '';
  for(var i = 0; i < coursesList.length; i++){
    if(coursesList[i].name.toLowerCase().includes(search)){
      box += `<tr>
                <th scope="row">${i + 1}</th>
                <td>${coursesList[i].name}</td>
                <td>${coursesList[i].code}</td>
                <td>${'$' + coursesList[i].price}</td>
                <td>${coursesList[i].description}</td>
                <td>
                  <button onclick="editCourse(${i})" class="btn bg-warning">Edit</button>
                  <button onclick="deleteCourse(${i})" class="btn bg-danger">Delete</button>
                </td>
              </tr>`
    }
  }
    tableBody.innerHTML = box;  
}

var currentIndex;

function editCourse(index){
  currentIndex = index;
  courseName.value = coursesList[index].name;
  courseCode.value = coursesList[index].code;
  coursePrice.value = coursesList[index].price;
  courseDescription.value = coursesList[index].description;
  addBtn.classList.add('d-none');
  updateBtn.classList.remove('d-none');
}

function updateCourse(){
  coursesList[currentIndex].name = courseName.value;
  coursesList[currentIndex].code = courseCode.value;
  coursesList[currentIndex].price = coursePrice.value;
  coursesList[currentIndex].description = courseDescription.value;
  localStorage.setItem('courses', JSON.stringify(coursesList));
  displayCourse();
  clearValue();
  updateBtn.classList.add('d-none');
  addBtn.classList.remove('d-none');
}

// OR...

// function updateCourse(){
//   var course = {
//       name: courseName.value,
//       code: courseCode.value,
//       price: coursePrice.value,
//       description: courseDescription.value
//   };
//   coursesList.splice(currentIndex, 1, course);
//   localStorage.setItem('courses', JSON.stringify(coursesList));
//   displayCourse();
//   clearValue();
//   updateBtn.classList.add('d-none');
//   addBtn.classList.remove('d-none');
// }

function courseNameValidation(){
  var nameRegex = /^[A-Z][a-z]{3,8}$/;
  var nameTestResult = nameRegex.test(courseName.value);
  if(nameTestResult){
    nameError.classList.add('d-none');
    courseName.classList.add('is-valid');
    courseName.classList.remove('is-invalid');
  }
  else{
    nameError.classList.remove('d-none');
    courseName.classList.remove('is-valid');
    courseName.classList.add('is-invalid');
  }
  return nameTestResult;
}

function courseCodeValidation(){
  var codeRegex = /^[A-Z]{3}\d{3}$/;
  var codeTestResult = codeRegex.test(courseCode.value);
  if(codeTestResult && repeatedCode()){
    codeError.classList.add('d-none');
    courseCode.classList.add('is-valid');
    courseCode.classList.remove('is-invalid');
  }
  else{
    codeError.classList.remove('d-none');
    courseCode.classList.remove('is-valid');
    courseCode.classList.add('is-invalid');
  }
    
  return codeTestResult;
}    

function repeatedCode(){
  for(let i=0;i<coursesList.length;i++){
    if(coursesList[i].code.includes(courseCode.value)){
      return false;
    }
  }
  return true;
}

function coursePriceValidation(){
  var priceRegex = /\b([1-9][0-9]{3}|10000)\b/;
  var priceTestResult = priceRegex.test(coursePrice.value);
  if(priceTestResult){
    priceError.classList.add('d-none');
    courseCode.classList.add('is-valid');
    courseCode.classList.remove('is-invalid');
  }
  else{
    priceError.classList.remove('d-none');
    courseCode.classList.remove('is-valid');
    courseCode.classList.add('is-invalid');
  }
  return priceTestResult;
}

function courseDescriptionValidation(){
  var descriptionRegex = /^[A-Za-z]{3,500}$/;
  var descriptionTestResult = descriptionRegex.test(courseDescription.value);
  if(descriptionTestResult){
    descriptionError.classList.add('d-none');
    courseCode.classList.add('is-valid');
    courseCode.classList.remove('is-invalid');
  }
  else{
    descriptionError.classList.remove('d-none');
    courseCode.classList.remove('is-valid');
    courseCode.classList.add('is-invalid');
  }
  return descriptionTestResult;  
}

function validateAll(){
  if (courseNameValidation() && courseCodeValidation() && coursePriceValidation() && courseDescriptionValidation()) {
    return true
  }
  else {
    return false
  }
}