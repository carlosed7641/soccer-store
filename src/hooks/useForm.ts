import { useEffect, useMemo, useState } from 'react'
import { FormDataValues, FormValidations } from '../types'

export const useForm = (initialForm: FormDataValues, formValidations: FormValidations) => {
  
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

        interface Aaa {
            [key: string]: string | null
        }

        const formCheckedValues = {} as Aaa

        for (const formField of Object.keys(formValidations)) {

            const [fn, errorMessage] = formValidations[formField as keyof typeof formValidations]
            
            formCheckedValues[`${formField}Valid`] = fn( formState[formField] ) ? null : errorMessage

        }

        setFormValidator(formCheckedValues)
    }

    return {
        formState,
        onInputChange,
        formValidator,
        isFormValid,
        setFormState
    }
}