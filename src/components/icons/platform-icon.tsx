import type { TaskPlatform } from "@/lib/mock-data";

type PlatformIconProps = {
    platform: TaskPlatform;
    className?: string;
};

const JiraIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} viewBox="0 0 24 24" fill="currentColor">
        <path d="M2.227,13.72,10.9,2.477a1.056,1.056,0,0,1,1.826,0L21.4,13.72a1.056,1.056,0,0,1-.913,1.583H3.14A1.056,1.056,0,0,1,2.227,13.72Zm1.826,0h15.5L12,4.3,4.053,13.72Z" />
    </svg>
);

const TrelloIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.571,2.286H3.429A1.143,1.143,0,0,0,2.286,3.429V20.571A1.143,1.143,0,0,0,3.429,21.714H20.571A1.143,1.143,0,0,0,21.714,20.571V3.429A1.143,1.143,0,0,0,20.571,2.286ZM11.143,16H5.714V7.143h5.429Zm7.143,0H12.857V7.143h5.429Z" />
    </svg>
);

const SlackIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} viewBox="0 0 24 24" fill="currentColor">
        <path d="M5.04,15.12c0,1.44,1.2,2.64,2.64,2.64h2.64V15.12H5.04Zm0-6.24,0,2.64H7.68V8.88H5.04ZM8.88,5.04c-1.44,0-2.64,1.2-2.64,2.64V10.32h2.64V5.04Zm6.24,0V7.68h2.64V5.04c0-1.44-1.2-2.64-2.64-2.64H12.48l0,2.64h2.64ZM18.96,8.88c0-1.44-1.2-2.64-2.64-2.64H13.68V8.88h5.28Zm0,6.24H16.32v2.64h2.64c1.44,0,2.64-1.2,2.64-2.64v-2.64H18.96v2.64Zm-6.24,3.84v-2.64H10.08v2.64c0,1.44,1.2,2.64,2.64,2.64H15.12v-2.64H12.72Zm-3.84-6.24H6.24v2.64h2.64c1.44,0,2.64-1.2,2.64-2.64V10.08H8.88v2.64Z" />
    </svg>
);

const GoogleWorkspaceIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} viewBox="0 0 24 24" fill="currentColor">
        <path d="M10,9.33V14.67C10,15.4,10.6,16,11.33,16H12.67C13.4,16,14,15.4,14,14.67V12.92C15.16,12.58,16,11.45,16,10.17C16,8.59,14.7,7.33,13.08,7.33C11.83,7.33,10.79,8,10.3,8.92V9.33Z" />
        <path d="M21.9,8.15L15.85,2.1C15.66,1.91,15.41,1.8,15.15,1.8H8.85C8.59,1.8,8.34,1.91,8.15,2.1L2.1,8.15C1.91,8.34,1.8,8.59,1.8,8.85V15.15C1.8,15.41,1.91,15.66,2.1,15.85L8.15,21.9C8.34,22.09,8.59,22.2,8.85,22.2H15.15C15.41,22.2,15.66,22.09,15.85,21.9L21.9,15.85C22.09,15.66,22.2,15.41,22.2,15.15V8.85C22.2,8.59,22.09,8.34,21.9,8.15ZM20,15.15C20,15.26,19.96,15.36,19.88,15.44L13.84,21.48C13.76,21.56,13.66,21.6,13.55,21.6H10.45C10.34,21.6,10.24,21.56,10.16,21.48L4.12,15.44C4.04,15.36,4,15.26,4,15.15V10.45C4,10.34,4.04,10.24,4.12,10.16L10.16,4.12C10.24,4.04,10.34,4,10.45,4H13.55C13.66,4,13.76,4.04,13.84,4.12L19.88,10.16C19.96,10.24,20,10.34,20,10.45V15.15Z" />
    </svg>
);


export function PlatformIcon({ platform, className }: PlatformIconProps) {
    switch (platform) {
        case 'Jira':
            return <JiraIcon className={className} />;
        case 'Trello':
            return <TrelloIcon className={className} />;
        case 'Slack':
            return <SlackIcon className={className} />;
        case 'Google Workspace':
            return <GoogleWorkspaceIcon className={className} />;
        default:
            return null;
    }
}
