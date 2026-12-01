import { useEffect } from "react";
import CardNav from './CardNav';
import logo from './logo.svg';

function Header1()
{
    const items = [
            {
                label: 'About',
                description: 'The people and the story behind the studio.',
                links: [
                { label: 'Home', href: '/' },
                { label: 'Register', href: '/register' },
                {label: 'login',href: '/login'}
                ]
            },
            {
                label: 'Features',
                description: 'Features and sections availbale in the project',
                links: [
                { label: 'Products', href: '/product' },
                { label: 'Recipes', href: '/recipes' },
                {label: 'Gallery',href: '/gallery'},
                {label: 'Photos',href : '/photos'},
                {label: 'Users',href: '/users'}
                ]
            },
            {
                label: 'Contact',
                description: 'Say hello, we read everything.',
                links: [
                { label: 'Email', href: 'mailto:hello@example.com' },
                { label: 'LinkedIn', href: 'https://linkedin.com' }
                ]
            }
            ];
            
    return(
        <>
            <CardNav
            logo={logo}
            logoAlt="Company"
            items={items}
            cta={{ label: 'Get started', href: '/signup' }}
            cardEffect="rise"
            openOn="click"
                surface="glass"
                stagger={0.12}
                bounce={0.2}
                menuLabel
                speed={1}
                cardHeight={200}
                maxWidth={1000}
                intro
            />
        </>
    )
}

export default Header1;