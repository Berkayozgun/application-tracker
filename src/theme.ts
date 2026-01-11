export const Theme = {
    colors: {
        primary: '#4361EE',
        secondary: '#3F37C9',
        accent: '#4895EF',

        background: '#0F172A', // Deep slate navy
        card: '#1E293B',       // Slate blue-grey
        surface: '#334155',
        cardSurface: '#1E293B', // Using same as card for now, or could be slightly lighter/darker

        text: '#F8FAFC',
        textMuted: '#94A3B8',
        textDimmed: '#64748B',

        white: '#FFFFFF',
        border: '#334155',

        status: {
            applied: {
                bg: 'rgba(67, 97, 238, 0.15)',
                text: '#4CC9F0',
                icon: 'send'
            },
            interviewing: {
                bg: 'rgba(247, 181, 0, 0.15)',
                text: '#F7B500',
                icon: 'users'
            },
            offer: {
                bg: 'rgba(76, 201, 71, 0.15)',
                text: '#4CC947',
                icon: 'award'
            },
            rejected: {
                bg: 'rgba(247, 37, 133, 0.15)',
                text: '#F72585',
                icon: 'x-circle'
            }
        },

        actions: {
            danger: '#EF4444',
            success: '#10B981',
            warning: '#F59E0B'
        }
    },

    spacing: {
        xs: 4,
        sm: 8,
        md: 16,
        lg: 24,
        xl: 32,
        xxl: 48
    },

    radius: {
        sm: 6,
        md: 12,
        lg: 16,
        xl: 24,
        full: 9999
    }
};

export type AppTheme = typeof Theme;
