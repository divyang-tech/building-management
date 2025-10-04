import Typography from '../../../../components/Typography';
import { CardRoot, Title } from '../styles';

export interface CardProps {
  title: string;
  value: string;
  className?: string;
}

const Card = ({ title, value, className }: CardProps) => {
  return (
    <CardRoot className={className}>
      <Title variant="textMdRegular">{title}</Title>
      <Typography variant="paragraphRegular">{value}</Typography>
    </CardRoot>
  );
};

export default Card;
