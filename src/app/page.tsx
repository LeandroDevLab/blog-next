import { Header } from '@/components/Header';
export default async function HomePage() {
  console.log('Rendering HomePage');
  return (
    <div>
      <h1>Home Page</h1>
      <Header />
    </div>
  );
}
