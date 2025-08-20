/*
 *
 * HomePage
 *
 */

import React, { memo, useState, useEffect } from 'react';
import deployRequests from '../../api/mszajt-deploy-trigger';
import { Button } from '@strapi/design-system/Button';
import { Table, Thead, Tbody, Tr, Td, Th } from '@strapi/design-system/Table';
import { Box, Flex, Typography, Loader } from '@strapi/design-system';

const HomePage = () => {
  const [rowCount, setRowCount] = useState(0);
  const [deployList, setDeployList] = useState([]);
  const [loadingList, setLoadingList] = useState(false);
  const [loadingButton, setLoadingButton] = useState(false);

  const fetchDeployList = async () => {
    setLoadingList(true);
    const response = await deployRequests.fetchDeployList();
    setDeployList(response.data);
    setRowCount(response.data.length);
    setLoadingList(false);
  };

  const triggerDeploy = async () => {
    setLoadingButton(true);
    const response = await deployRequests.deployGatsby();
    setDeployList((currentList) => [...response.data, ...currentList]);
    setLoadingButton(false);
  };

  useEffect(() => {
    fetchDeployList();
  }, []);

  return (
    <Box padding={8} background="neutral100">
      <Flex style={{ marginBottom: '20px', gap: '20px' }}>
        <Button
          loading={loadingButton}
          style={{ width: loadingButton ? '170px' : '118px' }}
          onClick={triggerDeploy}
        >
          {!loadingButton ? 'Trigger deploy' : 'Triggering deploy...'}
        </Button>
        <Typography textColor="neutral800">
          Press this button to trigger a deploy of the Marketing site. It should take about 15 minutes to
          finish.
        </Typography>
      </Flex>
      {loadingList && <Loader />}
      {!loadingList && (
        <Table colCount={4} rowCount={rowCount}>
          <Thead>
            <Tr>
              <Th>
                <Typography variant="sigma">Id</Typography>
              </Th>
              <Th>
                <Typography variant="sigma">Created at</Typography>
              </Th>
              <Th>
                <Typography variant="sigma">Reason</Typography>
              </Th>
              <Th>
                <Typography variant="sigma">Status</Typography>
              </Th>
            </Tr>
          </Thead>
          <Tbody>
            {deployList.map((entry) => (
              <Tr key={entry.id}>
                <Td>
                  <Typography textColor="neutral800">{entry.id}</Typography>
                </Td>
                <Td>
                  <Typography textColor="neutral800">{entry.createdAt}</Typography>
                </Td>
                <Td>
                  <Typography textColor="neutral800">{entry.reason}</Typography>
                </Td>
                <Td>
                  <Typography textColor="neutral800">{entry.status}</Typography>
                </Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      )}
    </Box>
  );
};

export default memo(HomePage);
