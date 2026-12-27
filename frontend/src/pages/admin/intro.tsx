import {
  Anchor,
  Button,
  Center,
  Container,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import Link from "next/link";
import Logo from "../../components/Logo";
import Meta from "../../components/Meta";
import useHomeHref from "../../hooks/homeHref.hook";

const Intro = () => {
  const homeRef = useHomeHref();

  return (
    <>
      <Meta title="Intro" />
      <Container size="xs">
        <Stack>
          <Center>
            <Logo height={80} width={80} />
          </Center>
          <Center>
            <Title order={2}>欢迎使用尤湖沿网盘</Title>
          </Center>
          <Text>
            尤湖沿网盘基于开源项目 Pingvin Share X 二次开发。原项目地址：{" "}
            <Anchor
              target="_blank"
              href="https://github.com/smp46/pingvin-share-x"
            >
              GitHub
            </Anchor>{" "}
          </Text>
          <Text>
            感谢原作者和开源社区的贡献。{" "}
            <Anchor target="_blank" href="https://github.com/sponsors/smp46">
              GitHub Sponsors ❤️
            </Anchor>{" "}
          </Text>
          <Text>现在可以开始配置您的网盘了。</Text>
          <Text mt="lg">接下来您想：</Text>
          <Stack>
            <Button href="/admin/config/general" component={Link}>
              配置网盘
            </Button>
            <Button href={homeRef} component={Link} variant="light">
              进入网盘
            </Button>
          </Stack>
        </Stack>
      </Container>
    </>
  );
};

export default Intro;
