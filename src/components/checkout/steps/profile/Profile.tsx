import { useCheckoutStepsStore } from '../../../../store'
import { ProfileForm, ProfileSummary } from './index'

export const Profile = () => {

    const { step } = useCheckoutStepsStore()

    return (
        <section className="bg-[color:var(--bg-color-secondary)] p-10 rounded-lg shadow-md">
            { step === 1 ? <ProfileForm /> : <ProfileSummary /> }
        </section>
    )
}