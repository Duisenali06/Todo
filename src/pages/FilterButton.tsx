import React from 'react';
import { DownOutlined,  UserOutlined } from '@ant-design/icons';
import type { MenuProps } from 'antd';
import { Button, Dropdown, Space, } from 'antd';



const items: MenuProps['items'] = [
    {
        label: 'Done',
        key: '1',
        icon: <UserOutlined />,
    },
    {
        label: 'Not Done',
        key: '2',
        icon: <UserOutlined />,
    },

];

const menuProps = {
    items,

};

const App: React.FC = () => (
    <Space wrap>
        <Dropdown menu={menuProps}>
            <Button  icon={<DownOutlined />} iconPlacement="end">
                ALL
            </Button>
        </Dropdown>
    </Space>
);

export default App;