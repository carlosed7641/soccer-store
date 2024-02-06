import { useEffect, useMemo, useState } from 'react'

// type FormState<T> = { [K in keyof T]: string }

// type ValidationFunction<T> = (value: T[keyof T]) => boolean

// type FormValidations<T> = { [K in keyof T]: [ValidationFunction<T>, string] }

export const useForm = (initialForm = {}, formValidations = {}) => {
  
    const [formState, setFormState] = useState(initialForm)
    const [formValidator, setFormValidator] = useState({})

    useEffect(()=> createValidators(), [formState]) // eslint-disable-line react-hooks/exhaustive-deps

    const isFormValid = useMemo(() => {

        for (const formValue of Object.keys(formValidator)) {

            if (formValidator[formValue as keyof typeof formValidator] != null) return false
            
        }

        return true
        
    }, [formValidator])

    const onInputChange = ({ target }: React.ChangeEvent<HTMLInputElement | HTMLSelectElement >) => {

        const { id, value, type } = target

        setFormState({
            ...formState,
            [ id ]: type === 'checkbox' ? (target as HTMLInputElement).checked : value
        })

    }


    const createValidators = () =>  {

        const formCheckedValues = {}

        for (const formField of Object.keys(formValidations)) {

            //@ts-expect-error test
            const [fn, errorMessage] = formValidations[formField]
            //@ts-expect-error test
            formCheckedValues[`${formField}Valid`] = fn( formState[formField]) ? null : errorMessage

        }

        setFormValidator(formCheckedValues)
    }

    return {
        formState,
        onInputChange,
        formValidator,
        isFormValid
    }
}