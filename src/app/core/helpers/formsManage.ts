import {
  FormGroup,
  ValidationErrors,
  FormControl,
  FormArray,
  AbstractControl,
} from '@angular/forms';

type formControlType = FormControl | FormGroup | FormArray;

export abstract class FormManage {
  private form: FormGroup;
  private secondForm: FormGroup;
  private thirdForm: FormGroup;
  private fourthForm: FormGroup;

  setForm(form: FormGroup) {
    this.form = form;
  }

  setSecondForm(secondForm: FormGroup) {
    this.secondForm = secondForm;
  }
  setThirdForm(thirdForm: FormGroup) {
    this.thirdForm = thirdForm;
  }
  setFourthForm(fourthForm: FormGroup) {
    this.fourthForm = fourthForm;
  }

  markAllFieldsTouched(formGroup = this.form) {
    Object.keys(formGroup.controls).forEach((field) => {
      const control = formGroup.get(field) as formControlType;
      if (control instanceof FormControl) {
        control.markAsTouched({ onlySelf: true });
      } else if (control instanceof FormGroup) {
        this.markAllFieldsTouched(control);
      } else if (control instanceof FormArray) {
        this.markFormArrayControlsAsTouched(control);
      }
    });
  }

  markAllSecondFormFieldsTouched(secondFormGroup = this.secondForm) {
    Object.keys(secondFormGroup.controls).forEach((field) => {
      const control = secondFormGroup.get(field) as formControlType;
      if (control instanceof FormControl) {
        control.markAsTouched({ onlySelf: true });
      } else if (control instanceof FormGroup) {
        this.markAllSecondFormFieldsTouched(control);
      } else if (control instanceof FormArray) {
        this.markFormArrayControlsAsTouchedForSecondForm(control);
      }
    });
  }
  markAllThirdFormFieldsTouched(thirdFormGroup = this.thirdForm) {
    Object.keys(thirdFormGroup.controls).forEach((field) => {
      const control = thirdFormGroup.get(field) as formControlType;
      if (control instanceof FormControl) {
        control.markAsTouched({ onlySelf: true });
      } else if (control instanceof FormGroup) {
        this.markAllThirdFormFieldsTouched(control);
      } else if (control instanceof FormArray) {
        this.markFormArrayControlsAsTouchedForThirdForm(control);
      }
    });
  }
  markAllFourthFormFieldsTouched(fourthFormGroup = this.fourthForm) {
    Object.keys(fourthFormGroup.controls).forEach((field) => {
      const control = fourthFormGroup.get(field) as formControlType;
      if (control instanceof FormControl) {
        control.markAsTouched({ onlySelf: true });
      } else if (control instanceof FormGroup) {
        this.markAllFourthFormFieldsTouched(control);
      } else if (control instanceof FormArray) {
        this.markFormArrayControlsAsTouchedForFourthForm(control);
      }
    });
  }

  // Get FormArray and mark as touched
  markFormArrayControlsAsTouched(formArray: FormArray) {
    formArray.controls.forEach((formArrayControl) => {
      if (formArrayControl instanceof FormControl) {
        formArrayControl.markAsTouched({ onlySelf: true });
      } else if (formArrayControl instanceof FormGroup) {
        this.markAllFieldsTouched(formArrayControl);
      } else if (formArrayControl instanceof FormArray) {
        this.markFormArrayControlsAsTouched(formArrayControl);
      }
    });
  }
  // Get FormArray and mark as touched
  markFormArrayControlsAsTouchedForSecondForm(formArray: FormArray) {
    formArray.controls.forEach((formArrayControl) => {
      if (formArrayControl instanceof FormControl) {
        formArrayControl.markAsTouched({ onlySelf: true });
      } else if (formArrayControl instanceof FormGroup) {
        this.markAllSecondFormFieldsTouched(formArrayControl);
      } else if (formArrayControl instanceof FormArray) {
        this.markFormArrayControlsAsTouchedForSecondForm(formArrayControl);
      }
    });
  }
  markFormArrayControlsAsTouchedForThirdForm(formArray: FormArray) {
    formArray.controls.forEach((formArrayControl) => {
      if (formArrayControl instanceof FormControl) {
        formArrayControl.markAsTouched({ onlySelf: true });
      } else if (formArrayControl instanceof FormGroup) {
        this.markAllThirdFormFieldsTouched(formArrayControl);
      } else if (formArrayControl instanceof FormArray) {
        this.markFormArrayControlsAsTouchedForThirdForm(formArrayControl);
      }
    });
  }
  markFormArrayControlsAsTouchedForFourthForm(formArray: FormArray) {
    formArray.controls.forEach((formArrayControl) => {
      if (formArrayControl instanceof FormControl) {
        formArrayControl.markAsTouched({ onlySelf: true });
      } else if (formArrayControl instanceof FormGroup) {
        this.markAllFourthFormFieldsTouched(formArrayControl);
      } else if (formArrayControl instanceof FormArray) {
        this.markFormArrayControlsAsTouchedForFourthForm(formArrayControl);
      }
    });
  }

  isFieldValid(
    ControlName: string,
    formGroupName?: string,
    formArrayName?: string,
    controlIndex?: any
  ) {
    if (formArrayName) {
      if (ControlName) {
        const formGroup = (this.form.get(formArrayName) as FormArray).controls[
          controlIndex
        ] as FormGroup;
        return (
          formGroup.controls[ControlName].touched &&
          formGroup.controls[ControlName].invalid
        );
      } else {
        const formArray = (this.form.get(formArrayName) as FormArray).controls;
        return (
          formArray[controlIndex].touched && formArray[controlIndex].invalid
        );
      }
    } else if (formGroupName) {
      return (
        (this.form.controls[formGroupName] as FormGroup).controls[ControlName]
          .touched &&
        (this.form.controls[formGroupName] as FormGroup).controls[ControlName]
          .invalid
      );
    } else {
      return (
        this.form.controls[ControlName].touched &&
        this.form.controls[ControlName].invalid
      );
    }
  }

  isSecondFormFieldValid(
    ControlName: string,
    formGroupName?: string,
    formArrayName?: string,
    controlIndex?: any
  ) {
    if (formArrayName) {
      if (ControlName) {
        const secondFormGroup = (
          this.secondForm.get(formArrayName) as FormArray
        ).controls[controlIndex] as FormGroup;

        return (
          secondFormGroup.controls[ControlName].touched &&
          secondFormGroup.controls[ControlName].invalid
        );
      } else {
        const formArray = (this.secondForm.get(formArrayName) as FormArray)
          .controls;
        return (
          formArray[controlIndex].touched && formArray[controlIndex].invalid
        );
      }
    } else if (formGroupName) {
      return (
        (this.secondForm.controls[formGroupName] as FormGroup).controls[
          ControlName
        ].touched &&
        (this.secondForm.controls[formGroupName] as FormGroup).controls[
          ControlName
        ].invalid
      );
    } else {
      return (
        this.secondForm.controls[ControlName].touched &&
        this.secondForm.controls[ControlName].invalid
      );
    }
  }
  isThirdFormFieldValid(
    ControlName: string,
    formGroupName?: string,
    formArrayName?: string,
    controlIndex?: any
  ) {
    if (formArrayName) {
      if (ControlName) {
        const thirdFormGroup = (this.thirdForm.get(formArrayName) as FormArray)
          .controls[controlIndex] as FormGroup;

        return (
          thirdFormGroup.controls[ControlName].touched &&
          thirdFormGroup.controls[ControlName].invalid
        );
      } else {
        const formArray = (this.thirdForm.get(formArrayName) as FormArray)
          .controls;
        return (
          formArray[controlIndex].touched && formArray[controlIndex].invalid
        );
      }
    } else if (formGroupName) {
      return (
        (this.thirdForm.controls[formGroupName] as FormGroup).controls[
          ControlName
        ].touched &&
        (this.thirdForm.controls[formGroupName] as FormGroup).controls[
          ControlName
        ].invalid
      );
    } else {
      return (
        this.thirdForm.controls[ControlName].touched &&
        this.thirdForm.controls[ControlName].invalid
      );
    }
  }
  isFourthFormFieldValid(
    ControlName: string,
    formGroupName?: string,
    formArrayName?: string,
    controlIndex?: any
  ) {
    if (formArrayName) {
      if (ControlName) {
        const fourthFormGroup = (
          this.fourthForm.get(formArrayName) as FormArray
        ).controls[controlIndex] as FormGroup;

        return (
          fourthFormGroup.controls[ControlName].touched &&
          fourthFormGroup.controls[ControlName].invalid
        );
      } else {
        const formArray = (this.fourthForm.get(formArrayName) as FormArray)
          .controls;
        return (
          formArray[controlIndex].touched && formArray[controlIndex].invalid
        );
      }
    } else if (formGroupName) {
      return (
        (this.fourthForm.controls[formGroupName] as FormGroup).controls[
          ControlName
        ].touched &&
        (this.fourthForm.controls[formGroupName] as FormGroup).controls[
          ControlName
        ].invalid
      );
    } else {
      return (
        this.fourthForm.controls[ControlName].touched &&
        this.fourthForm.controls[ControlName].invalid
      );
    }
  }
  setControllerValue(name: any, value: any) {
    this.form.controls[name]?.setValue(value);
  }
  setControllerValueTwo(name: any, value: any) {
    this.secondForm.controls[name]?.setValue(value);
  }
  getFormValidationErrors() {
    Object.keys(this.form.controls).forEach((key) => {
      const controlErrors: ValidationErrors | null = this.form.get(key)!.errors;
      if (controlErrors != null) {
        Object.keys(controlErrors).forEach((keyError) => {
          console.log(
            'Key control: ' + key + ', keyError: ' + keyError + ', err value: ',
            controlErrors[keyError]
          );
        });
      }
    });
  }
  get isFormValid() {
    this.markAllFieldsTouched();
    return this.form.valid;
  }
  get isSecondFormValid() {
    this.markAllSecondFormFieldsTouched();
    return this.secondForm.valid;
  }
  get isThirdFormValid() {
    this.markAllThirdFormFieldsTouched();
    return this.thirdForm.valid;
  }
  get isFourthFormValid() {
    this.markAllFourthFormFieldsTouched();
    return this.fourthForm.valid;
  }
  get FormValue() {
    return this.form.value;
  }
  get secondFormValue() {
    return this.secondForm.value;
  }
  get thirdFormValue() {
    return this.thirdForm.value;
  }
  get fourthFormValue() {
    return this.fourthForm.value;
  }
  resetForm() {
    this.form.reset();
  }
  resetSecondForm() {
    this.secondForm.reset();
  }
  setFormErrors(errors: any) {
    Object.keys(errors).forEach((error) => {
      if (this.form.controls[error]) {
        this.form.controls[error].setErrors({ incorrect: true });
      }
    });
  }
  /**
   * set data to the form
   * @param data
   */
  setDataToForm(data: any) {
    Object.keys(data).forEach((key) => {
      if (this.form.controls[key]) {
        this.setControllerValue(key, data[key]);
      }
    });
  }
  /**
   * set data to the form
   * @param data
   */
  setDataToSecondForm(data: any) {
    Object.keys(data).forEach((key) => {
      if (this.secondForm.controls[key]) {
        this.setControllerValueTwo(key, data[key]);
      }
    });
  }
  /**
   * set data to the form
   * @param data
   */
  setDataToThirdForm(data: any) {
    Object.keys(data).forEach((key) => {
      if (this.thirdForm.controls[key]) {
        this.setControllerValue(key, data[key]);
      }
    });
  }
  /**
   * set data to the form
   * @param data
   */
  setDataToFourthForm(data: any) {
    Object.keys(data).forEach((key) => {
      if (this.fourthForm.controls[key]) {
        this.setControllerValue(key, data[key]);
      }
    });
  }
  addControllerTOTheForm(name: any, data: any, validators = []) {
    this.form.addControl(name, new FormControl(data, validators));
  }

  getControllerValue(name: any) {
    if (this.form.controls[name]) return this.form.controls[name].value;
  }
  getFormFieldErrors(name: any) {
    const controlErrors: ValidationErrors | null =
      this.form.controls[name].errors;
    if (controlErrors != null) {
      Object.keys(controlErrors).forEach((keyError) => {
        console.log(
          'Key control: ' + name + ', keyError: ' + keyError + ', err value: ',
          controlErrors[keyError]
        );
      });
    }
    return controlErrors;
  }

  passwordValidator(
    confirmPassword: AbstractControl,
    errorKey: string,
    passwordControlName: string
  ) {
    if (confirmPassword.parent) {
      const parentForm = confirmPassword.parent as FormGroup;
      if (
        confirmPassword.value !== parentForm.get(passwordControlName)!.value
      ) {
        return { [errorKey]: true };
      } else {
        return null;
      }
    }
    return null;
  }
}
