import { GithubIcon, InstagramIcon, LinkedinIcon, LucideGithub } from 'lucide-react';
import Link from 'next/link';
import React from 'react'

const SocialMedia = () => {
    const socials = [{ icon: <LucideGithub />, name: "GitHub", ref: "https://github.com/SrSadra" }, { icon: <LinkedinIcon />, name: "LinkedIn", href: "https://www.linkedin.com/in/srsadra" }, { icon: <InstagramIcon />, name: "Instagram", href: "https://www.instagram.com/srsadra" }];

    return (
        // <tooltip
        <div className='flex gap-3'>
            {socials.map((social) => (
                <Link key={social.name} target='_blank' rel='noopener noreferrer' href={social.href ? social.href : '/'}  className='border rounded-full h-10 w-10 p-2 hover:border-primary'>
                    {social.icon}
                </Link>
            ))}
        </div>
    )
}

export default SocialMedia
