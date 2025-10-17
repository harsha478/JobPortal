import { PasswordInput, rem, TextInput, Checkbox, Anchor, Button } from '@mantine/core';
import { IconAt, IconLock } from '@tabler/icons-react';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { Underline } from 'tabler-icons-react';
const SignUp=()=>{
    const navigate = useNavigate();
    return <div className="w-1/2 px-20 flex flex-col justify-center gap-3">
        <div className="text-2xl font-semibold">Create Account</div>
        <TextInput withAsterisk label="Full Name" placeholder="Your name"/>
        <TextInput withAsterisk leftSection={<IconAt style={{ width: rem(16), height: rem(16)}} />} label="Your email" placeholder="Your email"/>
        <PasswordInput withAsterisk leftSection={<IconLock style={{ width: rem(16), height: rem(16)}} />} label="Password" placeholder="Password" />
        <PasswordInput withAsterisk leftSection={<IconLock style={{ width: rem(16), height: rem(16)}} />} label="Confirm Password" placeholder="Confirm Password" />
        <Checkbox className="text-bright-sun-400" autoContrast label={<>I accept{' '}<Anchor >terms & conditions</Anchor></>}/>
        <Button autoContrast variant="filled">Sign up</Button>
        <div className="mx-auto">Have an account? <Link to="/login" className="text-bright-sun-400 hover:underline">Login</Link></div>
    </div>
}
export default SignUp;