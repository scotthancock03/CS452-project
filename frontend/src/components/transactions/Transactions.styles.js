import { COLORS, sharedTableStyles } from '../../styles/tablePageStyles';

const TRUNCATE_TEXT = { minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis' };

export const styles = {
  ...sharedTableStyles,
  headerBox: {
    ...sharedTableStyles.headerBox,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 1.5,
  },
  loadingBox: { display: 'flex', justifyContent: 'center', alignItems: 'center', flexGrow: 1 },
  itemTitle: { ...TRUNCATE_TEXT, fontWeight: 600, fontSize: 'clamp(0.875rem, 2.5vw, 1rem)', color: COLORS.inkDark },
  dateText: { ...TRUNCATE_TEXT, color: COLORS.inkMuted, fontSize: 'clamp(0.72rem, 2vw, 0.8rem)' },
  tableHeaderCell: (width) => ({ position: 'relative', width }),
  stockChip: (isPositive) => ({
    bgcolor: isPositive ? COLORS.successBg : COLORS.dangerBg,
    color: isPositive ? COLORS.successText : COLORS.dangerText,
    fontWeight: 700,
    height: 26,
    '& .MuiChip-label': { fontSize: '0.8125rem', px: 1 },
  }),
  resizer: {
    position: 'absolute',
    right: 0,
    top: 0,
    height: '100%',
    width: 5,
    cursor: 'col-resize',
    '&:hover, &:active': { bgcolor: COLORS.primaryBlue },
  },
};